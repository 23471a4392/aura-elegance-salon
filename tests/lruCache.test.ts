// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { LRUCache } from '../src/perf/lruCache';

describe('Bounded LRU Memoization Cache', () => {
  it('evicts least-recently-used entries and tracks hit rate accurately', () => {
    const cache = new LRUCache<string, number>(2);
    cache.set('a', 1);
    cache.set('b', 2);
    expect(cache.get('a')).toBe(1);
    cache.set('c', 3); // evicts 'b'
    expect(cache.get('b')).toBeUndefined();
    expect(cache.get('c')).toBe(3);
    expect(cache.getStats().hits).toBe(2);
    expect(cache.getStats().misses).toBe(1);
    expect(cache.getStats().hitRatePct).toBe(67);
  });
});
