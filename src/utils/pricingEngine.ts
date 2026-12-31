import { ServiceItemDetailed, ServiceVariant } from '../types/service';
import { CustomerMembership, MembershipTierName } from '../types/customer';
import { PromoCoupon, CouponValidationResult } from '../types/package';

export interface ServiceAddOnItem {
  id: string;
  name: string;
  priceINR: number;
  durationMinutes: number;
  category: string;
}

export interface PricingBreakdownInput {
  service: ServiceItemDetailed;
  selectedVariantId?: string;
  selectedAddOns?: ServiceAddOnItem[];
  membership?: CustomerMembership;
  coupon?: PromoCoupon;
  appointmentDate?: string; // YYYY-MM-DD
  appointmentTime?: string; // "10:00 AM"
  isMultipleServicesInSession?: boolean;
  totalServicesCountInSession?: number;
}

export interface PriceCalculationResult {
  baseServicePriceINR: number;
  variantAdjustmentINR: number;
  variantAppliedName?: string;
  addOnsTotalINR: number;
  grossServiceTotalINR: number;
  comboBundleDiscountINR: number;
  comboBundleDiscountPercentage: number;
  membershipDiscountINR: number;
  membershipDiscountPercentage: number;
  couponDiscountINR: number;
  couponCodeApplied?: string;
  totalDiscountINR: number;
  netTaxableAmountINR: number;
  estimatedGstINR: number;
  finalPayableAmountINR: number;
  discountSavingsSummary: string[];
}

/**
 * Standard Tier discount percentages across Aura Elegance memberships.
 */
export const MEMBERSHIP_TIER_DISCOUNTS: Record<MembershipTierName, number> = {
  'Standard': 0,
  'Silver Sparkle': 10,
  'Gold Glamour': 15,
  'Platinum Prestige': 20,
  'Diamond Imperial': 25,
};

/**
 * Multi-service bundle discount tiers.
 * Booking 2 services gives 5% off, 3 services gives 10% off, 4+ services gives 15% off.
 */
export function calculateComboDiscountPercentage(servicesCount: number): number {
  if (servicesCount >= 4) return 15;
  if (servicesCount === 3) return 10;
  if (servicesCount === 2) return 5;
  return 0;
}

/**
 * Validates whether a coupon is eligible for a given spend and service category.
 */
export function validateAndApplyCoupon(
  coupon: PromoCoupon,
  orderSpendINR: number,
  serviceCategory?: string,
  branchId?: string,
  isFirstTimeCustomer: boolean = false
): CouponValidationResult {
  const nowStr = new Date().toISOString().split('T')[0];

  if (!coupon.isActive) {
    return {
      isValid: false,
      discountCalculatedINR: 0,
      rejectionReason: `Coupon code '${coupon.code}' is currently inactive.`,
    };
  }

  if (nowStr < coupon.validFrom) {
    return {
      isValid: false,
      discountCalculatedINR: 0,
      rejectionReason: `Coupon code '${coupon.code}' is not yet active (valid from ${coupon.validFrom}).`,
    };
  }

  if (nowStr > coupon.validUntil) {
    return {
      isValid: false,
      discountCalculatedINR: 0,
      rejectionReason: `Coupon code '${coupon.code}' expired on ${coupon.validUntil}.`,
    };
  }

  if (coupon.usageLimitTotal > 0 && coupon.timesUsed >= coupon.usageLimitTotal) {
    return {
      isValid: false,
      discountCalculatedINR: 0,
      rejectionReason: `Coupon code '${coupon.code}' has reached its maximum global usage cap.`,
    };
  }

  if (coupon.isFirstTimeUserOnly && !isFirstTimeCustomer) {
    return {
      isValid: false,
      discountCalculatedINR: 0,
      rejectionReason: `Coupon code '${coupon.code}' is exclusively reserved for first-time salon guests.`,
    };
  }

  if (orderSpendINR < coupon.minimumOrderSpendINR) {
    return {
      isValid: false,
      discountCalculatedINR: 0,
      rejectionReason: `Minimum order spend of ₹${coupon.minimumOrderSpendINR.toLocaleString('en-IN')} required to redeem coupon '${coupon.code}'.`,
    };
  }

  if (coupon.applicableCategories && coupon.applicableCategories.length > 0 && serviceCategory) {
    const isCategoryAllowed = coupon.applicableCategories.includes(serviceCategory) || coupon.applicableCategories.includes('all');
    if (!isCategoryAllowed) {
      return {
        isValid: false,
        discountCalculatedINR: 0,
        rejectionReason: `Coupon '${coupon.code}' is not valid for category '${serviceCategory}'.`,
      };
    }
  }

  if (coupon.applicableBranches && coupon.applicableBranches.length > 0 && branchId) {
    const isBranchAllowed = coupon.applicableBranches.includes(branchId) || coupon.applicableBranches.includes('all');
    if (!isBranchAllowed) {
      return {
        isValid: false,
        discountCalculatedINR: 0,
        rejectionReason: `Coupon '${coupon.code}' cannot be redeemed at the selected branch.`,
      };
    }
  }

  let discountCalculatedINR = 0;
  if (coupon.discountType === 'percentage') {
    const rawDiscount = (orderSpendINR * coupon.discountValue) / 100;
    discountCalculatedINR = coupon.maxDiscountAmountINR
      ? Math.min(rawDiscount, coupon.maxDiscountAmountINR)
      : rawDiscount;
  } else {
    discountCalculatedINR = Math.min(coupon.discountValue, orderSpendINR);
  }

  discountCalculatedINR = Math.round(discountCalculatedINR);

  return {
    isValid: true,
    coupon,
    discountCalculatedINR,
  };
}

/**
 * Computes dynamic, transparent itemized pricing for a treatment booking session.
 */
export function calculateDynamicServicePrice(input: PricingBreakdownInput): PriceCalculationResult {
  const {
    service,
    selectedVariantId,
    selectedAddOns = [],
    membership,
    coupon,
    totalServicesCountInSession = 1,
  } = input;

  const baseServicePriceINR = service.basePriceINR;
  let variantAdjustmentINR = 0;
  let variantAppliedName: string | undefined = undefined;

  if (service.hasVariants && service.variants && selectedVariantId) {
    const matchedVariant = service.variants.find((v) => v.id === selectedVariantId);
    if (matchedVariant) {
      variantAdjustmentINR = matchedVariant.priceINR - baseServicePriceINR;
      variantAppliedName = matchedVariant.name;
    }
  }

  const addOnsTotalINR = selectedAddOns.reduce((sum, item) => sum + item.priceINR, 0);
  const grossServiceTotalINR = Math.max(0, baseServicePriceINR + variantAdjustmentINR + addOnsTotalINR);

  const discountSavingsSummary: string[] = [];

  // 1. Combo bundle discount
  const comboBundleDiscountPercentage = calculateComboDiscountPercentage(totalServicesCountInSession);
  let comboBundleDiscountINR = 0;
  if (comboBundleDiscountPercentage > 0) {
    comboBundleDiscountINR = Math.round((grossServiceTotalINR * comboBundleDiscountPercentage) / 100);
    discountSavingsSummary.push(`Multi-Treatment Combo (-${comboBundleDiscountPercentage}%): Saved ₹${comboBundleDiscountINR}`);
  }

  // 2. Membership tier privilege discount
  const membershipTierName: MembershipTierName = membership?.isActive && membership?.tier ? membership.tier : 'Standard';
  const membershipDiscountPercentage = MEMBERSHIP_TIER_DISCOUNTS[membershipTierName] || 0;
  let membershipDiscountINR = 0;
  if (membershipDiscountPercentage > 0) {
    const amountAfterCombo = grossServiceTotalINR - comboBundleDiscountINR;
    membershipDiscountINR = Math.round((amountAfterCombo * membershipDiscountPercentage) / 100);
    discountSavingsSummary.push(`${membershipTierName} Privilege (-${membershipDiscountPercentage}%): Saved ₹${membershipDiscountINR}`);
  }

  // 3. Promo coupon discount
  let couponDiscountINR = 0;
  let couponCodeApplied: string | undefined = undefined;
  if (coupon) {
    const currentSubtotal = grossServiceTotalINR - comboBundleDiscountINR - membershipDiscountINR;
    const couponResult = validateAndApplyCoupon(coupon, currentSubtotal, service.category);
    if (couponResult.isValid) {
      couponDiscountINR = couponResult.discountCalculatedINR;
      couponCodeApplied = coupon.code;
      discountSavingsSummary.push(`Promo Coupon '${coupon.code}': Saved ₹${couponDiscountINR}`);
    }
  }

  const totalDiscountINR = Math.min(
    grossServiceTotalINR,
    comboBundleDiscountINR + membershipDiscountINR + couponDiscountINR
  );

  const netTaxableAmountINR = Math.max(0, grossServiceTotalINR - totalDiscountINR);
  const estimatedGstINR = Math.round((netTaxableAmountINR * 18) / 100);
  const finalPayableAmountINR = netTaxableAmountINR + estimatedGstINR;

  return {
    baseServicePriceINR,
    variantAdjustmentINR,
    variantAppliedName,
    addOnsTotalINR,
    grossServiceTotalINR,
    comboBundleDiscountINR,
    comboBundleDiscountPercentage,
    membershipDiscountINR,
    membershipDiscountPercentage,
    couponDiscountINR,
    couponCodeApplied,
    totalDiscountINR,
    netTaxableAmountINR,
    estimatedGstINR,
    finalPayableAmountINR,
    discountSavingsSummary,
  };
}
