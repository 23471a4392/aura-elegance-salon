import { executeAnalyticsJob } from './analyticsHandlers';
import type {
  AnalyticsJobType,
  AnalyticsPayloadMap,
  AnalyticsResultMap,
  AnalyticsWorkerResponse,
} from './analyticsProtocol';

export interface WorkerLike {
  postMessage(message: unknown): void;
  onmessage: ((event: MessageEvent<AnalyticsWorkerResponse>) => void) | null;
  onerror: ((event: ErrorEvent) => void) | null;
  terminate(): void;
}

export class AnalyticsWorkerClient {
  private worker: WorkerLike | null;
  private sequence = 0;
  private pending = new Map<
    string,
    { resolve: (value: unknown) => void; reject: (reason: Error) => void }
  >();

  constructor(worker: WorkerLike | null = null) {
    this.worker = worker;
    if (this.worker) {
      this.worker.onmessage = (event) => {
        const data = event.data;
        const entry = this.pending.get(data.id);
        if (!entry) return;
        this.pending.delete(data.id);
        if (data.ok) {
          entry.resolve(data.result);
        } else {
          entry.reject(new Error(data.error ?? 'Worker error'));
        }
      };
      this.worker.onerror = (event) => {
        const message = event.message || 'Analytics worker crashed';
        this.pending.forEach((entry) => entry.reject(new Error(message)));
        this.pending.clear();
      };
    }
  }

  run<T extends AnalyticsJobType>(
    type: T,
    payload: AnalyticsPayloadMap[T]
  ): Promise<AnalyticsResultMap[T]> {
    const id = `job-${++this.sequence}`;
    if (!this.worker) {
      const response = executeAnalyticsJob({ id, type, payload });
      if (response.ok && response.result !== undefined) {
        return Promise.resolve(response.result);
      }
      return Promise.reject(new Error(response.error ?? 'Analytics execution failed'));
    }

    return new Promise<AnalyticsResultMap[T]>((resolve, reject) => {
      this.pending.set(id, {
        resolve: resolve as (value: unknown) => void,
        reject,
      });
      this.worker!.postMessage({ id, type, payload });
    });
  }

  dispose(): void {
    this.pending.forEach((entry) => entry.reject(new Error('Analytics worker terminated')));
    this.pending.clear();
    this.worker?.terminate();
    this.worker = null;
  }
}
