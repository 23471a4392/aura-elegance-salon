import type { CouponValidationResult, PromoCoupon } from '../types/package';

export interface VoucherEvaluationContext {
  code: string;
  orderSubtotalINR: number;
  dateIso: string;
  branchId: string;
  categories: string[];
  isFirstTimeGuest: boolean;
  guestMembershipTier?: string;
}

const TIER_RANK: Record<string, number> = {
  'Silver Alabaster': 1,
  'Gold Glamour': 2,
  'Gold Silk': 2,
  'Platinum Royale': 3,
  'Imperial Diamond Circle': 4,
};

export function evaluatePromoCoupon(
  coupons: PromoCoupon[],
  ctx: VoucherEvaluationContext
): CouponValidationResult {
  const normalized = ctx.code.trim().toUpperCase();
  const coupon = coupons.find((c) => c.code.toUpperCase() === normalized);
  if (!coupon) {
    return { isValid: false, discountCalculatedINR: 0, rejectionReason: 'Coupon code not found.' };
  }
  if (!coupon.isActive) {
    return { isValid: false, coupon, discountCalculatedINR: 0, rejectionReason: 'Coupon is inactive.' };
  }
  if (coupon.timesUsed >= coupon.usageLimitTotal) {
    return { isValid: false, coupon, discountCalculatedINR: 0, rejectionReason: 'Usage limit reached.' };
  }
  if (ctx.dateIso < coupon.validFrom || ctx.dateIso > coupon.validUntil) {
    return { isValid: false, coupon, discountCalculatedINR: 0, rejectionReason: 'Coupon is outside validity window.' };
  }
  if (coupon.isFirstTimeUserOnly && !ctx.isFirstTimeGuest) {
    return { isValid: false, coupon, discountCalculatedINR: 0, rejectionReason: 'Valid for first-time guests only.' };
  }
  if (ctx.orderSubtotalINR < coupon.minimumOrderSpendINR) {
    return {
      isValid: false,
      coupon,
      discountCalculatedINR: 0,
      rejectionReason: `Minimum spend of INR ${coupon.minimumOrderSpendINR} required.`,
    };
  }
  if (coupon.membershipTierRequired) {
    const reqRank = TIER_RANK[coupon.membershipTierRequired] ?? 99;
    const guestRank = ctx.guestMembershipTier ? (TIER_RANK[ctx.guestMembershipTier] ?? 0) : 0;
    if (guestRank < reqRank) {
      return {
        isValid: false,
        coupon,
        discountCalculatedINR: 0,
        rejectionReason: `Requires ${coupon.membershipTierRequired} tier or higher.`,
      };
    }
  }
  if (
    coupon.applicableBranches &&
    !coupon.applicableBranches.includes('all') &&
    !coupon.applicableBranches.includes(ctx.branchId)
  ) {
    return { isValid: false, coupon, discountCalculatedINR: 0, rejectionReason: 'Not valid at this branch.' };
  }
  if (
    coupon.applicableCategories &&
    !coupon.applicableCategories.includes('all') &&
    !ctx.categories.some((cat) => coupon.applicableCategories!.includes(cat))
  ) {
    return { isValid: false, coupon, discountCalculatedINR: 0, rejectionReason: 'Not applicable to selected categories.' };
  }

  let rawDiscount =
    coupon.discountType === 'percentage'
      ? (ctx.orderSubtotalINR * coupon.discountValue) / 100
      : coupon.discountValue;
  if (coupon.maxDiscountAmountINR !== undefined) {
    rawDiscount = Math.min(rawDiscount, coupon.maxDiscountAmountINR);
  }
  const discountCalculatedINR = Math.min(ctx.orderSubtotalINR, Math.round(rawDiscount));

  return {
    isValid: true,
    coupon,
    discountCalculatedINR,
  };
}
