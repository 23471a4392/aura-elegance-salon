export type TaskPriority = 'high' | 'normal' | 'low';

interface QueuedTask<T> {
  id: number;
  priority: TaskPriority;
  run: () => T | Promise<T>;
  resolve: (value: T) => void;
  reject: (reason?: unknown) => void;
}

const PRIORITY_WEIGHT: Record<TaskPriority, number> = {
  high: 0,
  normal: 1,
  low: 2,
};

export class PriorityTaskScheduler {
  private readonly queue: QueuedTask<unknown>[] = [];
  private nextId = 1;
  private running = 0;
  private readonly maxConcurrency: number;

  constructor(maxConcurrency = 2) {
    this.maxConcurrency = Math.max(1, Math.floor(maxConcurrency));
  }

  enqueue<T>(run: () => T | Promise<T>, priority: TaskPriority = 'normal'): Promise<T> {
    return new Promise<T>((resolve, reject) => {
      const task: QueuedTask<unknown> = {
        id: this.nextId++,
        priority,
        run,
        resolve: resolve as (value: unknown) => void,
        reject,
      };
      this.queue.push(task);
      this.queue.sort((a, b) => {
        const diff = PRIORITY_WEIGHT[a.priority] - PRIORITY_WEIGHT[b.priority];
        return diff !== 0 ? diff : a.id - b.id;
      });
      this.drain();
    });
  }

  getPendingCount(): number {
    return this.queue.length;
  }

  getActiveCount(): number {
    return this.running;
  }

  private drain(): void {
    while (this.running < this.maxConcurrency && this.queue.length > 0) {
      const task = this.queue.shift()!;
      this.running++;
      Promise.resolve()
        .then(() => task.run())
        .then(
          (result) => task.resolve(result),
          (error) => task.reject(error)
        )
        .finally(() => {
          this.running--;
          this.drain();
        });
    }
  }
}
