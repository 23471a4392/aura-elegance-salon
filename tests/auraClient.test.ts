// @vitest-environment node
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AuraApiClient } from '../src/api/auraClient';

describe('Aura REST API Client & Offline Queue', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('queues offline appointment submissions and flushes when connectivity returns', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('Network down'));
    const client = new AuraApiClient('http://127.0.0.1:8787', 500);

    const queued = await client.submitAppointmentOrQueue({ customerName: 'Ananya' });
    expect(queued.synced).toBe(false);
    expect(client.getQueueLength()).toBe(1);

    fetchMock.mockResolvedValue({
      ok: true,
      json: async () => ({ appointment: { id: 'apt-1' } }),
    } as Response);

    const flushed = await client.flushOfflineQueue();
    expect(flushed).toEqual({ flushed: 1, remaining: 0 });
  });
});
