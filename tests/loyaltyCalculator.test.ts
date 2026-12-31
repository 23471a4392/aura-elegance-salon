// @vitest-environment node
import { describe, expect, it } from 'vitest';
import {
  calculateEarnedPoints,
  calculatePointRedemption,
  createLoyaltyLedgerEntry,
  evaluateTierProgression,
} from '../src/utils/loyaltyCalculator';

describe('Loyalty Points, Redemption Cap & Tier Progression Engine', () => {
  it('applies tier multipliers and caps redemption at 50% of bill subtotal', () => {
    const std = calculateEarnedPoints(2000);
    expect(std.totalPointsEarned).toBe(100);

    const diamond = calculateEarnedPoints(2000, {
      isActive: true,
      tier: 'Diamond Imperial',
      memberId: 'm1',
      startDate: '2026-01-01',
      expiryDate: '2027-01-01',
      discountPercentage: 25,
    } as any);
    expect(diamond.totalPointsEarned).toBe(200);

    const redemption = calculatePointRedemption(1500, 2000, 2000);
    expect(redemption.pointsApproved).toBe(1000);
    expect(redemption.remainingPointsBalance).toBe(1000);

    const zero = calculatePointRedemption(100, 2000, 0);
    expect(zero.isEligible).toBe(false);
  });

  it('tracks spend progression across all 5 luxury membership tiers', () => {
    expect(evaluateTierProgression(0).currentTier).toBe('Standard');
    expect(evaluateTierProgression(25000).currentTier).toBe('Gold Glamour');
    expect(evaluateTierProgression(120000).currentTier).toBe('Diamond Imperial');
    expect(evaluateTierProgression(120000).progressPercentage).toBe(100);

    const entry = createLoyaltyLedgerEntry(500, 'redeemed', 200, 'Facial voucher');
    expect(entry.balanceAfter).toBe(300);
  });
});
