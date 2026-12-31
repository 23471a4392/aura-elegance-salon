import { CustomerMembership, CustomerLoyaltyWallet, LoyaltyLedgerEntry, MembershipTierName } from '../types/customer';

export interface PointsCalculationResult {
  spendAmountINR: number;
  basePointsEarned: number;
  tierMultiplier: number;
  tierBonusPoints: number;
  totalPointsEarned: number;
  estimatedPointsValueINR: number;
  tierApplied: MembershipTierName;
}

export interface PointsRedemptionResult {
  pointsRequested: number;
  pointsApproved: number;
  rupeeDiscountINR: number;
  remainingPointsBalance: number;
  maxAllowablePointsForBill: number;
  isEligible: boolean;
  message: string;
}

export interface TierProgressionStatus {
  currentTier: MembershipTierName;
  nextTier?: MembershipTierName;
  annualSpendToDateINR: number;
  thresholdForNextTierINR?: number;
  progressPercentage: number;
  amountNeededToUpgradeINR?: number;
  tierBenefitsSummary: string[];
}

export const POINTS_CONVERSION_RATE_INR = 1; // 1 point = ₹1 INR
export const BASE_POINTS_PER_100_SPEND = 5;  // 5% standard reward
export const MAX_REDEMPTION_PERCENTAGE_OF_BILL = 50; // Points can cover at most 50% of bill

export const TIER_SPEND_THRESHOLDS: Record<MembershipTierName, number> = {
  'Standard': 0,
  'Silver Sparkle': 10000,
  'Gold Glamour': 25000,
  'Platinum Prestige': 50000,
  'Diamond Imperial': 100000,
};

export const TIER_MULTIPLIERS: Record<MembershipTierName, number> = {
  'Standard': 1.0,
  'Silver Sparkle': 1.2,
  'Gold Glamour': 1.5,
  'Platinum Prestige': 1.8,
  'Diamond Imperial': 2.0,
};

/**
 * Computes loyalty points earned for a given transaction amount.
 */
export function calculateEarnedPoints(
  spendAmountINR: number,
  membership?: CustomerMembership
): PointsCalculationResult {
  const safeSpend = Math.max(0, spendAmountINR);
  const basePoints = Math.floor((safeSpend / 100) * BASE_POINTS_PER_100_SPEND);

  const tier: MembershipTierName = membership?.isActive && membership?.tier ? membership.tier : 'Standard';
  const multiplier = TIER_MULTIPLIERS[tier] || 1.0;

  const totalPoints = Math.round(basePoints * multiplier);
  const tierBonus = totalPoints - basePoints;

  return {
    spendAmountINR: safeSpend,
    basePointsEarned: basePoints,
    tierMultiplier: multiplier,
    tierBonusPoints: tierBonus,
    totalPointsEarned: totalPoints,
    estimatedPointsValueINR: totalPoints * POINTS_CONVERSION_RATE_INR,
    tierApplied: tier,
  };
}

/**
 * Validates and processes loyalty point redemption against a bill subtotal.
 */
export function calculatePointRedemption(
  pointsToRedeem: number,
  billSubtotalINR: number,
  walletBalancePoints: number
): PointsRedemptionResult {
  if (walletBalancePoints <= 0) {
    return {
      pointsRequested: pointsToRedeem,
      pointsApproved: 0,
      rupeeDiscountINR: 0,
      remainingPointsBalance: 0,
      maxAllowablePointsForBill: 0,
      isEligible: false,
      message: 'No available loyalty points in customer wallet.',
    };
  }

  // Maximum redemption allowed is 50% of the bill value
  const maxAllowableRupees = Math.floor((billSubtotalINR * MAX_REDEMPTION_PERCENTAGE_OF_BILL) / 100);
  const maxAllowablePoints = Math.min(walletBalancePoints, Math.floor(maxAllowableRupees / POINTS_CONVERSION_RATE_INR));

  if (pointsToRedeem <= 0) {
    return {
      pointsRequested: 0,
      pointsApproved: 0,
      rupeeDiscountINR: 0,
      remainingPointsBalance: walletBalancePoints,
      maxAllowablePointsForBill: maxAllowablePoints,
      isEligible: true,
      message: 'No points requested for redemption.',
    };
  }

  const pointsApproved = Math.min(pointsToRedeem, maxAllowablePoints);
  const rupeeDiscountINR = pointsApproved * POINTS_CONVERSION_RATE_INR;
  const remainingPointsBalance = walletBalancePoints - pointsApproved;

  const message =
    pointsApproved < pointsToRedeem
      ? `Redeemed capped at ${pointsApproved} points (max ${MAX_REDEMPTION_PERCENTAGE_OF_BILL}% bill allowance). Saved ₹${rupeeDiscountINR}.`
      : `Successfully redeemed ${pointsApproved} points. Saved ₹${rupeeDiscountINR}.`;

  return {
    pointsRequested: pointsToRedeem,
    pointsApproved,
    rupeeDiscountINR,
    remainingPointsBalance,
    maxAllowablePointsForBill: maxAllowablePoints,
    isEligible: true,
    message,
  };
}

/**
 * Evaluates customer annual spend and determines current membership tier & progress towards next tier.
 */
export function evaluateTierProgression(annualSpendINR: number, currentTierOverride?: MembershipTierName): TierProgressionStatus {
  const tiers: MembershipTierName[] = ['Standard', 'Silver Sparkle', 'Gold Glamour', 'Platinum Prestige', 'Diamond Imperial'];

  let activeTier: MembershipTierName = 'Standard';
  for (let i = tiers.length - 1; i >= 0; i--) {
    if (annualSpendINR >= TIER_SPEND_THRESHOLDS[tiers[i]]) {
      activeTier = tiers[i];
      break;
    }
  }

  if (currentTierOverride && TIER_SPEND_THRESHOLDS[currentTierOverride] > TIER_SPEND_THRESHOLDS[activeTier]) {
    activeTier = currentTierOverride;
  }

  const currentIndex = tiers.indexOf(activeTier);
  const nextTier = currentIndex < tiers.length - 1 ? tiers[currentIndex + 1] : undefined;

  let progressPercentage = 100;
  let amountNeededToUpgradeINR: number | undefined = undefined;
  let thresholdForNextTierINR: number | undefined = undefined;

  if (nextTier) {
    const currentFloor = TIER_SPEND_THRESHOLDS[activeTier];
    const nextCeiling = TIER_SPEND_THRESHOLDS[nextTier];
    thresholdForNextTierINR = nextCeiling;
    amountNeededToUpgradeINR = Math.max(0, nextCeiling - annualSpendINR);

    const spendInCurrentBracket = Math.max(0, annualSpendINR - currentFloor);
    const bracketSpan = nextCeiling - currentFloor;
    progressPercentage = Math.min(100, Math.round((spendInCurrentBracket / bracketSpan) * 100));
  }

  const benefitsMap: Record<MembershipTierName, string[]> = {
    'Standard': ['5 Points per ₹100 spend', 'Birthday month treat voucher', 'SMS booking alerts'],
    'Silver Sparkle': ['10% Flat off all services', '1.2x Loyalty points multiplier', '1 Free quarterly cleanup', 'Complimentary blow-dry'],
    'Gold Glamour': ['15% Flat off all services & retail', '1.5x Points multiplier', '2 Free quarterly cleanups', 'Priority weekend booking slots', 'Dedicated stylist preference'],
    'Platinum Prestige': ['20% Flat off all services', '1.8x Points multiplier', 'Complimentary HydraFacial booster', 'Free express valet & bridal lounge access'],
    'Diamond Imperial': ['25% VIP savings on all treatments', '2.0x Double Points on every spend', 'Unlimited express hair styling', 'Dedicated master aesthetician', 'VIP private suite guarantee'],
  };

  return {
    currentTier: activeTier,
    nextTier,
    annualSpendToDateINR: annualSpendINR,
    thresholdForNextTierINR,
    progressPercentage,
    amountNeededToUpgradeINR,
    tierBenefitsSummary: benefitsMap[activeTier] || [],
  };
}

/**
 * Creates a ledger transaction entry for the customer loyalty ledger.
 */
export function createLoyaltyLedgerEntry(
  currentBalance: number,
  type: 'earned' | 'redeemed' | 'expired' | 'bonus' | 'tier_upgrade',
  points: number,
  description: string,
  referenceId?: string
): LoyaltyLedgerEntry {
  const balanceAfter = type === 'redeemed' || type === 'expired'
    ? Math.max(0, currentBalance - points)
    : currentBalance + points;

  return {
    id: `ledg-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    date: new Date().toISOString().split('T')[0],
    type,
    points,
    balanceAfter,
    referenceId,
    description,
  };
}
