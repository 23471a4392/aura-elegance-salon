// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { getSearchIndexStats, searchSalonCatalog } from '../src/search/salonSearchIndex';

describe('Unified Salon Inverted Full-Text Search Index', () => {
  it('indexes services, retail products, and 5 Bengaluru branches', () => {
    const stats = getSearchIndexStats();
    expect(stats.branches).toBe(5);
    expect(stats.services).toBeGreaterThan(10);
    expect(stats.products).toBeGreaterThan(5);
    expect(stats.totalEntries).toBe(stats.services + stats.products + stats.branches);
  });

  it('supports kind filtering, maxPrice filtering, and multi-token search', () => {
    const indiranagar = searchSalonCatalog('indiranagar flagship', { kind: 'branch' });
    expect(indiranagar.length).toBe(1);

    const budgetServices = searchSalonCatalog('', { kind: 'service', maxPriceINR: 3000, limit: 15 });
    expect(budgetServices.every((s) => (s.priceINR ?? 0) <= 3000)).toBe(true);

    const oil = searchSalonCatalog('kerastase elixir', { kind: 'product' });
    expect(oil.length).toBeGreaterThanOrEqual(1);
    expect(oil[0].priceINR).toBe(4100);
  });
});
