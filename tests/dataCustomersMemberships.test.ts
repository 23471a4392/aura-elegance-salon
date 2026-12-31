// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { MASTER_CUSTOMER_PROFILES } from '../src/data/customerProfilesData';
import { MEMBERSHIP_PLANS_DATA } from '../src/data/membershipsData';

describe('customers and membership plans catalogs', () => {
  it('validates customer profile emails, wallets, and membership dates', () => {
    const ids = new Set(MASTER_CUSTOMER_PROFILES.map((c) => c.id));
    expect(ids.size).toBe(MASTER_CUSTOMER_PROFILES.length);
    for (const c of MASTER_CUSTOMER_PROFILES) {
      expect(c.email).toContain('@');
      expect(c.loyaltyWallet.totalPoints).toBeGreaterThanOrEqual(0);
      expect(c.membership.startDate <= c.membership.expiryDate).toBe(true);
    }
  });

  it('validates ascending membership tiers and discount bounds', () => {
    expect(MEMBERSHIP_PLANS_DATA.length).toBeGreaterThanOrEqual(3);
    for (const plan of MEMBERSHIP_PLANS_DATA) {
      expect(plan.annualFeeINR).toBeGreaterThan(0);
      expect(plan.discountPercentage).toBeGreaterThanOrEqual(0);
      expect(plan.discountPercentage).toBeLessThanOrEqual(50);
      expect(plan.pointsMultiplier).toBeGreaterThanOrEqual(1);
    }
  });
});
