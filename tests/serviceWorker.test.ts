// @vitest-environment node
import { describe, expect, it, vi } from 'vitest';
import {
  registerAuraServiceWorker,
  unregisterAuraServiceWorkers,
} from '../src/pwa/serviceWorkerManager';

describe('PWA Service Worker Registration Manager', () => {
  it('handles missing support, success, failure, and clean unregistration', async () => {
    expect((await registerAuraServiceWorker('/sw.js', undefined)).registered).toBe(false);

    const mockReg = { unregister: vi.fn().mockResolvedValue(true) };
    const okContainer = {
      register: vi.fn().mockResolvedValue(mockReg),
      getRegistrations: vi.fn().mockResolvedValue([mockReg]),
    } as unknown as ServiceWorkerContainer;

    expect((await registerAuraServiceWorker('/sw.js', okContainer)).registered).toBe(true);
    expect(await unregisterAuraServiceWorkers(okContainer)).toBe(1);

    const failContainer = {
      register: vi.fn().mockRejectedValue(new Error('Blocked')),
    } as unknown as ServiceWorkerContainer;
    const failed = await registerAuraServiceWorker('/sw.js', failContainer);
    expect(failed.registered).toBe(false);
    expect(failed.reason).toBe('Blocked');
  });
});
