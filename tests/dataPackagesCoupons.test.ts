// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { LUXURY_PACKAGES_DATA } from '../src/data/packagesData';
import { PROMOTIONAL_COUPONS_DATA } from '../src/data/couponsData';

describe('packages and promo coupons catalogs', () => {
  it('validates package savings math and inclusion totals', () => {
    const codes = new Set(LUXURY_PACKAGES_DATA.map((p) => p.code));
    expect(codes.size).toBe(LUXURY_PACKAGES_DATA.length);
    for (const pkg of LUXURY_PACKAGES_DATA) {
      expect(pkg.packagePriceINR).toBeLessThanOrEqual(pkg.totalOriginalPriceINR);
      expect(pkg.savingsAmountINR).toBe(pkg.totalOriginalPriceINR - pkg.packagePriceINR);
      expect(pkg.validityDays).toBeGreaterThan(0);
      expect(pkg.inclusions.length).toBeGreaterThan(0);
    }
  });

  it('validates promo coupon codes, date ranges, and usage limits', () => {
    const codes = new Set(PROMOTIONAL_COUPONS_DATA.map((c) => c.code));
    expect(codes.size).toBe(PROMOTIONAL_COUPONS_DATA.length);
    for (const c of PROMOTIONAL_COUPONS_DATA) {
      expect(c.validFrom <= c.validUntil).toBe(true);
      expect(c.timesUsed).toBeLessThanOrEqual(c.usageLimitTotal);
      expect(c.discountValue).toBeGreaterThan(0);
    }
  });
});
