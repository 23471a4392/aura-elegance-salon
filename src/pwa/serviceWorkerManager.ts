export interface SwRegistrationOutcome {
  registered: boolean;
  reason?: string;
}

export async function registerAuraServiceWorker(
  swUrl = '/sw.js',
  container: ServiceWorkerContainer | undefined =
    typeof navigator !== 'undefined' ? navigator.serviceWorker : undefined
): Promise<SwRegistrationOutcome> {
  if (!container || typeof container.register !== 'function') {
    return { registered: false, reason: 'ServiceWorker API unavailable' };
  }
  try {
    await container.register(swUrl);
    return { registered: true };
  } catch (err) {
    return {
      registered: false,
      reason: err instanceof Error ? err.message : 'ServiceWorker registration failed',
    };
  }
}

export async function unregisterAuraServiceWorkers(
  container: ServiceWorkerContainer | undefined =
    typeof navigator !== 'undefined' ? navigator.serviceWorker : undefined
): Promise<number> {
  if (!container || typeof container.getRegistrations !== 'function') return 0;
  const regs = await container.getRegistrations();
  let removed = 0;
  for (const reg of regs) {
    if (await reg.unregister()) removed += 1;
  }
  return removed;
}
