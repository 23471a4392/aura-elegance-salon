export interface ObjectPoolStats {
  created: number;
  reused: number;
  released: number;
  dropped: number;
  inPool: number;
  maxSize: number;
}

export class ObjectPool<T> {
  private readonly items: T[] = [];
  private readonly factory: () => T;
  private readonly reset?: (item: T) => void;
  private readonly maxSize: number;
  private created = 0;
  private reused = 0;
  private released = 0;
  private dropped = 0;

  constructor(factory: () => T, options: { maxSize?: number; reset?: (item: T) => void } = {}) {
    this.factory = factory;
    this.reset = options.reset;
    this.maxSize = Math.max(1, Math.floor(options.maxSize ?? 64));
  }

  acquire(): T {
    const cached = this.items.pop();
    if (cached !== undefined) {
      this.reused++;
      return cached;
    }
    this.created++;
    return this.factory();
  }

  release(item: T): void {
    this.released++;
    this.reset?.(item);
    if (this.items.length < this.maxSize) {
      this.items.push(item);
    } else {
      this.dropped++;
    }
  }

  clear(): void {
    this.items.length = 0;
  }

  getStats(): ObjectPoolStats {
    return {
      created: this.created,
      reused: this.reused,
      released: this.released,
      dropped: this.dropped,
      inPool: this.items.length,
      maxSize: this.maxSize,
    };
  }
}
