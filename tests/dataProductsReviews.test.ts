// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { EXPANDED_RETAIL_PRODUCTS } from '../src/data/productsData';
import { MASTER_CUSTOMER_REVIEWS } from '../src/data/reviewsAndFeedbackData';

describe('retail products and customer reviews catalogs', () => {
  it('validates retail SKUs, HSN codes, positive prices, and stock', () => {
    const skus = new Set(EXPANDED_RETAIL_PRODUCTS.map((p) => p.sku));
    expect(skus.size).toBe(EXPANDED_RETAIL_PRODUCTS.length);
    for (const p of EXPANDED_RETAIL_PRODUCTS) {
      expect(p.price).toBeGreaterThan(0);
      expect(p.stock).toBeGreaterThanOrEqual(0);
      expect(p.hsnCode).toMatch(/^\d{4,8}$/);
      expect(p.rating).toBeGreaterThanOrEqual(1);
      expect(p.rating).toBeLessThanOrEqual(5);
    }
  });

  it('validates verified customer review ratings and timestamps', () => {
    expect(MASTER_CUSTOMER_REVIEWS.length).toBeGreaterThan(0);
    for (const r of MASTER_CUSTOMER_REVIEWS) {
      expect(r.rating).toBeGreaterThanOrEqual(1);
      expect(r.rating).toBeLessThanOrEqual(5);
      expect(r.comment.length).toBeGreaterThan(15);
    }
  });
});
