// @vitest-environment node
import { describe, expect, it } from 'vitest';
import {
  CAPEX_ASSETS_SAMPLE,
  FRANCHISE_HUB_CONTRACTS,
  SAMPLE_MYSTERY_AUDIT,
} from '../src/data/franchiseData';
import {
  computeFranchiseRoyaltySummary,
  computeMonthlyDepreciation,
  computeMysteryAuditPercent,
} from '../src/franchise/royaltyEngine';

describe('Franchise Royalty, Mystery Audit & Capex Depreciation Engine', () => {
  it('computes royalty and marketing dues across hubs and flags pending settlements', () => {
    const summary = computeFranchiseRoyaltySummary(FRANCHISE_HUB_CONTRACTS);
    expect(summary.totalGrossTurnoverINR).toBe(10_200_000);
    expect(summary.totalRoyaltyDueINR).toBe(446_250);
    expect(summary.totalMarketingDueINR).toBe(148_750);
    expect(summary.pendingSettlementCount).toBe(1);
    expect(summary.averageAuditScore).toBeGreaterThan(95);
  });

  it('scores mystery audits and straight-line equipment depreciation', () => {
    const audit = computeMysteryAuditPercent(SAMPLE_MYSTERY_AUDIT);
    expect(audit.percent).toBe(98);
    expect(audit.tier).toBe('Five-Diamond');
    expect(computeMonthlyDepreciation(CAPEX_ASSETS_SAMPLE[0])).toBe(80_000);
  });
});
