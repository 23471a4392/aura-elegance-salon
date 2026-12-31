import type {
  CapexDepreciationAsset,
  FranchiseHubContract,
  MysteryGuestAuditReport,
} from '../data/franchiseData';

export interface RoyaltySummary {
  totalGrossTurnoverINR: number;
  totalRoyaltyDueINR: number;
  totalMarketingDueINR: number;
  pendingSettlementCount: number;
  averageAuditScore: number;
}

export function computeFranchiseRoyaltySummary(contracts: FranchiseHubContract[]): RoyaltySummary {
  if (contracts.length === 0) {
    return {
      totalGrossTurnoverINR: 0,
      totalRoyaltyDueINR: 0,
      totalMarketingDueINR: 0,
      pendingSettlementCount: 0,
      averageAuditScore: 0,
    };
  }
  const totalGrossTurnoverINR = contracts.reduce((s, c) => s + c.monthlyGrossTurnoverINR, 0);
  const totalRoyaltyDueINR = contracts.reduce((s, c) => s + Math.round((c.monthlyGrossTurnoverINR * c.monthlyRoyaltyPercentage) / 100), 0);
  const totalMarketingDueINR = contracts.reduce((s, c) => s + Math.round((c.monthlyGrossTurnoverINR * c.marketingFundPercentage) / 100), 0);
  const pendingSettlementCount = contracts.filter((c) => c.royaltySettlementStatus !== 'paid_cleared').length;
  const averageAuditScore = Math.round((contracts.reduce((s, c) => s + c.lastAuditScorePercent, 0) / contracts.length) * 10) / 10;

  return {
    totalGrossTurnoverINR,
    totalRoyaltyDueINR,
    totalMarketingDueINR,
    pendingSettlementCount,
    averageAuditScore,
  };
}

export function computeMysteryAuditPercent(report: MysteryGuestAuditReport): {
  achieved: number;
  max: number;
  percent: number;
  tier: 'Five-Diamond' | 'Four-Diamond' | 'Action Required';
} {
  const max = report.categories.reduce((s, c) => s + c.maxScore, 0);
  const achieved = report.categories.reduce((s, c) => s + c.achievedScore, 0);
  const percent = max > 0 ? Math.round((achieved / max) * 1000) / 10 : 0;
  const tier =
    percent >= 95 && report.criticalNonCompliances.length === 0
      ? 'Five-Diamond'
      : percent >= 85
      ? 'Four-Diamond'
      : 'Action Required';
  return { achieved, max, percent, tier };
}

export function computeMonthlyDepreciation(asset: Pick<CapexDepreciationAsset, 'originalCostINR' | 'usefulLifeYears'>): number {
  const months = Math.max(1, asset.usefulLifeYears * 12);
  return Math.round(Math.max(0, asset.originalCostINR) / months);
}
