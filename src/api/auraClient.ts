export interface OfflineQueueItem {
  id: string;
  endpoint: string;
  method: 'POST';
  payload: unknown;
  queuedAt: string;
}

export class AuraApiClient {
  private baseUrl: string;
  private timeoutMs: number;
  private queue: OfflineQueueItem[] = [];

  constructor(baseUrl = 'http://127.0.0.1:8787', timeoutMs = 4000) {
    this.baseUrl = baseUrl.replace(/\/+$/, '');
    this.timeoutMs = timeoutMs;
  }

  getQueueLength(): number {
    return this.queue.length;
  }

  getQueuedItems(): OfflineQueueItem[] {
    return [...this.queue];
  }

  private async requestJson<T>(path: string, init: RequestInit = {}, retries = 1): Promise<T> {
    let lastError: unknown;
    for (let attempt = 0; attempt <= retries; attempt++) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), this.timeoutMs);
      try {
        const res = await fetch(`${this.baseUrl}${path}`, {
          ...init,
          signal: controller.signal,
          headers: {
            'Content-Type': 'application/json',
            ...(init.headers ?? {}),
          },
        });
        if (!res.ok) {
          throw new Error(`HTTP ${res.status} for ${path}`);
        }
        return (await res.json()) as T;
      } catch (err) {
        lastError = err;
      } finally {
        clearTimeout(timer);
      }
    }
    throw lastError instanceof Error ? lastError : new Error('API request failed');
  }

  async checkHealth(): Promise<{ status: string; branchesCount: number }> {
    return this.requestJson('/api/health', { method: 'GET' }, 0);
  }

  async submitAppointmentOrQueue(payload: Record<string, unknown>): Promise<{ synced: boolean; queuedId?: string }> {
    try {
      await this.requestJson('/api/appointments', { method: 'POST', body: JSON.stringify(payload) }, 1);
      return { synced: true };
    } catch {
      const queuedId = `q-${Date.now()}-${this.queue.length + 1}`;
      this.queue.push({
        id: queuedId,
        endpoint: '/api/appointments',
        method: 'POST',
        payload,
        queuedAt: new Date().toISOString(),
      });
      return { synced: false, queuedId };
    }
  }

  async flushOfflineQueue(): Promise<{ flushed: number; remaining: number }> {
    const pending = [...this.queue];
    this.queue = [];
    let flushed = 0;
    for (const item of pending) {
      try {
        await this.requestJson(item.endpoint, { method: item.method, body: JSON.stringify(item.payload) }, 0);
        flushed += 1;
      } catch {
        this.queue.push(item);
      }
    }
    return { flushed, remaining: this.queue.length };
  }
}
