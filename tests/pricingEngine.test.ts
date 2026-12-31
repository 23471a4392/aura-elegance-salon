// @vitest-environment node
import { describe, expect, it } from 'vitest';
import {
  calculateComboDiscountPercentage,
  calculateDynamicServicePrice,
  validateAndApplyCoupon,
} from '../src/utils/pricingEngine';
import { LUXURY_SALON_SERVICES } from '../src/data/servicesData';
import { PROMOTIONAL_COUPONS_DATA } from '../src/data/couponsData';

describe('Dynamic Salon Pricing & Coupon Validation Engine', () => {
  it('computes combo tiers and dynamic service pricing with GST', () => {
    expect(calculateComboDiscountPercentage(1)).toBe(0);
    expect(calculateComboDiscountPercentage(2)).toBe(5);
    expect(calculateComboDiscountPercentage(3)).toBe(10);
    expect(calculateComboDiscountPercentage(5)).toBe(15);

    const service = LUXURY_SALON_SERVICES[0];
    const result = calculateDynamicServicePrice({
      service,
      selectedAddOns: [{ id: 'a1', name: 'Scalp Mist', priceINR: 500, durationMinutes: 15, category: 'Hair' }],
      totalServicesCountInSession: 2,
    });
    expect(result.grossServiceTotalINR).toBe(service.basePriceINR + 500);
    expect(result.comboBundleDiscountINR).toBeGreaterThan(0);
    expect(result.finalPayableAmountINR).toBe(result.netTaxableAmountINR + result.estimatedGstINR);
  });

  it('rejects inactive coupons and coupons below minimum spend', () => {
    const base = { ...PROMOTIONAL_COUPONS_DATA[0], isActive: false };
    expect(validateAndApplyCoupon(base, 10000).isValid).toBe(false);

    const active = {
      ...PROMOTIONAL_COUPONS_DATA[0],
      isActive: true,
      validFrom: '2020-01-01',
      validUntil: '2035-12-31',
      minimumOrderSpendINR: 5000,
      usageLimitTotal: 100,
      timesUsed: 0,
      isFirstTimeUserOnly: false,
      discountType: 'flat' as const,
      discountValue: 500,
    };
    expect(validateAndApplyCoupon(active, 2000).isValid).toBe(false);
    expect(validateAndApplyCoupon(active, 6000).discountCalculatedINR).toBe(500);
  });
});
