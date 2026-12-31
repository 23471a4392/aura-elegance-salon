// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { createAuraApiServer } from '../server/apiServer.mjs';

async function withServer(fn: (baseUrl: string) => Promise<void>) {
  const server = createAuraApiServer();
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const addr = server.address();
  const port = typeof addr === 'object' && addr ? addr.port : 0;
  try {
    await fn(`http://127.0.0.1:${port}`);
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
}

describe('Aura Elegance Zero-Dependency REST API Server', () => {
  it('serves health, branches, appointments, validated invoices, metrics, and backups', async () => {
    await withServer(async (base) => {
      const health = await fetch(`${base}/api/health`).then((r) => r.json());
      expect(health.status).toBe('ok');
      expect(health.branchesCount).toBe(5);

      const aptRes = await fetch(`${base}/api/appointments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: 'Ananya Reddy',
          serviceName: 'HydraFacial MD',
          appointmentDate: '2026-12-31',
          branchId: 'branch-indiranagar',
        }),
      });
      expect(aptRes.status).toBe(201);

      const badInv = await fetch(`${base}/api/invoices`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: 'Ananya',
          branchId: 'branch-indiranagar',
          taxableAmountINR: 5000,
          gstAmountINR: 100,
          grandTotalINR: 5100,
        }),
      });
      expect(badInv.status).toBe(422);

      const goodInv = await fetch(`${base}/api/invoices`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: 'Ananya',
          branchId: 'branch-indiranagar',
          taxableAmountINR: 5000,
          gstAmountINR: 900,
          grandTotalINR: 5900,
        }),
      });
      expect(goodInv.status).toBe(201);

      const metrics = await fetch(`${base}/api/metrics`).then((r) => r.json());
      expect(metrics.grossRevenueINR).toBe(5900);
      expect(metrics.gstCollectedINR).toBe(900);

      const backup = await fetch(`${base}/api/backup`).then((r) => r.json());
      expect(backup.invoices.length).toBe(1);
    });
  });
});
