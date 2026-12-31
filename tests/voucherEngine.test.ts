// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { PROMOTIONAL_COUPONS_DATA } from '../src/data/couponsData';
import { evaluatePromoCoupon } from '../src/loyalty/voucherEngine';

describe('voucherEngine', () => {
  it('caps percentage discounts, validates dates, and checks membership tiers', () => {
    const aura = evaluatePromoCoupon(PROMOTIONAL_COUPONS_DATA, {
      code: 'aura10',
      orderSubtotalINR: 20000,
      dateIso: '2026-09-02',
      branchId: 'indiranagar',
      categories: ['facial'],
      isFirstTimeGuest: false,
    });
    expect(aura.isValid).toBe(true);
    expect(aura.discountCalculatedINR).toBe(1000);

    const firstGlow = evaluatePromoCoupon(PROMOTIONAL_COUPONS_DATA, {
      code: 'FIRSTGLOW',
      orderSubtotalINR: 3000,
      dateIso: '2026-09-02',
      branchId: 'indiranagar',
      categories: ['facial'],
      isFirstTimeGuest: false,
    });
    expect(firstGlow.isValid).toBe(false);

    const vipDenied = evaluatePromoCoupon(PROMOTIONAL_COUPONS_DATA, {
      code: 'VIPEXPERIENCE',
      orderSubtotalINR: 10000,
      dateIso: '2026-09-02',
      branchId: 'indiranagar',
      categories: ['bridal_makeup'],
      isFirstTimeGuest: false,
      guestMembershipTier: 'Silver Alabaster',
    });
    expect(vipDenied.isValid).toBe(false);

    const vipAllowed = evaluatePromoCoupon(PROMOTIONAL_COUPONS_DATA, {
      code: 'VIPEXPERIENCE',
      orderSubtotalINR: 10000,
      dateIso: '2026-09-02',
      branchId: 'indiranagar',
      categories: ['bridal_makeup'],
      isFirstTimeGuest: false,
      guestMembershipTier: 'Platinum Royale',
    });
    expect(vipAllowed.isValid).toBe(true);
    expect(vipAllowed.discountCalculatedINR).toBe(2500);
  });

  it('rejects seasonal coupons outside active dates and mismatched categories', () => {
    const expiredSeason = evaluatePromoCoupon(PROMOTIONAL_COUPONS_DATA, {
      code: 'MONSOONSPA',
      orderSubtotalINR: 4000,
      dateIso: '2026-12-01',
      branchId: 'indiranagar',
      categories: ['facial'],
      isFirstTimeGuest: false,
    });
    expect(expiredSeason.isValid).toBe(false);

    const wrongCat = evaluatePromoCoupon(PROMOTIONAL_COUPONS_DATA, {
      code: 'BRIDAL20',
      orderSubtotalINR: 15000,
      dateIso: '2026-09-02',
      branchId: 'indiranagar',
      categories: ['threading'],
      isFirstTimeGuest: false,
    });
    expect(wrongCat.isValid).toBe(false);
  });
});
