// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { AnalyticsWorkerClient, type WorkerLike } from '../src/workers/analyticsClient';
import { executeAnalyticsJob } from '../src/workers/analyticsHandlers';
import type { AnalyticsWorkerRequest, AnalyticsWorkerResponse } from '../src/workers/analyticsProtocol';

function createMockWorker(): WorkerLike {
  const worker: WorkerLike = {
    onmessage: null,
    onerror: null,
    postMessage(raw) {
      const response = executeAnalyticsJob(raw as AnalyticsWorkerRequest);
      queueMicrotask(() => {
        worker.onmessage?.({ data: response } as MessageEvent<AnalyticsWorkerResponse>);
      });
    },
    terminate() {},
  };
  return worker;
}

describe('analyticsWorker', () => {
  it('summarizes revenue, GST, and categories while ignoring negative values', async () => {
    const client = new AnalyticsWorkerClient(null);
    const summary = await client.run('summarize_revenue', [
      { amountINR: 4000, gstRatePercent: 18, category: 'facial' },
      { amountINR: 1000, gstRatePercent: 18, category: 'hair_spa' },
      { amountINR: -500, gstRatePercent: 18, category: 'facial' },
    ]);

    expect(summary.taxableINR).toBe(5000);
    expect(summary.gstINR).toBe(900);
    expect(summary.grossINR).toBe(5900);
    expect(summary.byCategory).toEqual({ facial: 4000, hair_spa: 1000 });
  });

  it('ranks services and computes branch utilization over a WorkerLike transport', async () => {
    const client = new AnalyticsWorkerClient(createMockWorker());
    const ranked = await client.run('rank_services', [
      { serviceId: 's1', name: 'Cleanup', bookingsCount: 10, revenueINR: 15000 },
      { serviceId: 's2', name: 'Bridal Couture', bookingsCount: 2, revenueINR: 50000 },
    ]);
    const util = await client.run('branch_utilization', [
      { branchId: 'indiranagar', totalSlots: 20, bookedSlots: 15 },
      { branchId: 'lavelle', totalSlots: 0, bookedSlots: 0 },
    ]);
    client.dispose();

    expect(ranked[0].serviceId).toBe('s2');
    expect(ranked[0].averageTicketINR).toBe(25000);
    expect(util).toEqual([
      { branchId: 'indiranagar', utilizationPercent: 75, remainingSlots: 5 },
      { branchId: 'lavelle', utilizationPercent: 0, remainingSlots: 0 },
    ]);
  });
});
