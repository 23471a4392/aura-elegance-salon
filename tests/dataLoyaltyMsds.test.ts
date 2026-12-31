// @vitest-environment node
import { describe, expect, it } from 'vitest';
import {
  LOYALTY_TIER_DEFINITIONS,
  SAMPLE_CLIENT_PERKS,
  SAMPLE_POINTS_HISTORY,
} from '../src/data/loyaltyTiersData';
import { MASTER_BIOHAZARD_BATCHES, MASTER_MSDS_RECORDS } from '../src/data/msdsSafetyData';

describe('loyalty tiers and MSDS biohazard catalogs', () => {
  it('validates ascending loyalty tier spend thresholds and multipliers', () => {
    expect(LOYALTY_TIER_DEFINITIONS.length).toBe(4);
    for (let i = 1; i < LOYALTY_TIER_DEFINITIONS.length; i++) {
      expect(LOYALTY_TIER_DEFINITIONS[i].annualSpendThresholdINR).toBeGreaterThan(
        LOYALTY_TIER_DEFINITIONS[i - 1].annualSpendThresholdINR
      );
      expect(LOYALTY_TIER_DEFINITIONS[i].pointsAccrualMultiplier).toBeGreaterThan(
        LOYALTY_TIER_DEFINITIONS[i - 1].pointsAccrualMultiplier
      );
    }
    for (const perk of SAMPLE_CLIENT_PERKS) {
      expect(perk.valuationINR).toBeGreaterThan(0);
      expect(perk.redemptionCode).toBeTruthy();
    }
    expect(SAMPLE_POINTS_HISTORY.length).toBeGreaterThan(0);
  });

  it('validates MSDS NFPA ratings (0-4) and KSPCB biohazard manifests', () => {
    for (const sheet of MASTER_MSDS_RECORDS) {
      expect(sheet.casNumber).toMatch(/^\d{2,7}-\d{2}-\d$/);
      for (const score of [
        sheet.nfpaRating.health,
        sheet.nfpaRating.flammability,
        sheet.nfpaRating.instability,
      ]) {
        expect(score).toBeGreaterThanOrEqual(0);
        expect(score).toBeLessThanOrEqual(4);
      }
      expect(sheet.ppeMandatory.length).toBeGreaterThan(0);
    }
    for (const batch of MASTER_BIOHAZARD_BATCHES) {
      expect(batch.manifestId).toMatch(/^HAZ-KSPCB-/);
      expect(batch.weightKg).toBeGreaterThan(0);
    }
  });
});
