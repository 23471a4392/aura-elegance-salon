// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { ObjectPool } from '../src/perf/objectPool';
import { PriorityTaskScheduler } from '../src/perf/taskScheduler';

describe('ObjectPool', () => {
  it('reuses released objects, resets state, and enforces maxSize', () => {
    const pool = new ObjectPool<{ tags: string[] }>(() => ({ tags: [] }), {
      maxSize: 1,
      reset: (item) => {
        item.tags.length = 0;
      },
    });

    const a = pool.acquire();
    a.tags.push('bridal');
    const b = pool.acquire();
    pool.release(a);
    pool.release(b);

    const c = pool.acquire();
    expect(c).toBe(a);
    expect(c.tags).toEqual([]);

    const stats = pool.getStats();
    expect(stats.created).toBe(2);
    expect(stats.reused).toBe(1);
    expect(stats.released).toBe(2);
    expect(stats.dropped).toBe(1);
    expect(stats.inPool).toBe(0);
  });
});

describe('PriorityTaskScheduler', () => {
  it('executes higher-priority tasks first while respecting maxConcurrency', async () => {
    const scheduler = new PriorityTaskScheduler(1);
    const order: string[] = [];

    const p1 = scheduler.enqueue(async () => {
      order.push('first');
      await new Promise((r) => setTimeout(r, 10));
      return 1;
    }, 'normal');
    const pLow = scheduler.enqueue(() => {
      order.push('low');
      return 2;
    }, 'low');
    const pHigh = scheduler.enqueue(() => {
      order.push('high');
      return 3;
    }, 'high');

    const results = await Promise.all([p1, pLow, pHigh]);
    expect(results).toEqual([1, 2, 3]);
    expect(order).toEqual(['first', 'high', 'low']);
    expect(scheduler.getPendingCount()).toBe(0);
    expect(scheduler.getActiveCount()).toBe(0);
  });
});
