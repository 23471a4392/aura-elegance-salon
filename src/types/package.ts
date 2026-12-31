export interface PackageServiceItem {
  serviceId: string;
  serviceName: string;
  category: string;
  sessionsCount: number; // e.g. 3 sessions for skin peeling
  individualPriceINR: number;
}

export interface SalonPackageDetailed {
  id: string;
  code: string; // e.g. "PKG-BRD-ROYAL"
  title: string;
  tagline: string;
  category: 'Bridal' | 'Wellness & Spa' | 'Pre-Bridal Grooming' | 'Hair Transformation' | 'Skin Glow Cure' | 'Executive Grooming';
  description: string;
  inclusions: PackageServiceItem[];
  totalOriginalPriceINR: number;
  packagePriceINR: number;
  savingsAmountINR: number;
  discountPercentage: number;
  validityDays: number; // e.g. 90 days from purchase
  sessionsTotal: number;
  targetGender: 'Female' | 'Male' | 'Unisex';
  bannerImage: string;
  termsAndConditions: string[];
  isActive: boolean;
  isPopular: boolean;
}

export interface PromoCoupon {
  id: string;
  code: string; // e.g. "AURA10", "BRIDAL20", "FIRSTGLOW"
  title: string;
  description: string;
  discountType: 'percentage' | 'flat_amount';
  discountValue: number; // e.g. 15% or ₹500
  maxDiscountAmountINR?: number; // Cap e.g. ₹1,500
  minimumOrderSpendINR: number; // e.g. ₹2,000
  validFrom: string;
  validUntil: string;
  usageLimitTotal: number;
  timesUsed: number;
  isFirstTimeUserOnly: boolean;
  applicableBranches?: string[]; // Branch IDs or "all"
  applicableCategories?: string[]; // Service or product categories
  membershipTierRequired?: string;
  isActive: boolean;
}

export interface CouponValidationResult {
  isValid: boolean;
  coupon?: PromoCoupon;
  discountCalculatedINR: number;
  rejectionReason?: string;
}

export interface GiftVoucherCard {
  id: string;
  voucherCode: string;
  balanceINR: number;
  issuedDate: string;
  expiryDate: string;
  senderName: string;
  recipientName: string;
  recipientEmail: string;
  personalMessage?: string;
  status: 'active' | 'partially_redeemed' | 'redeemed' | 'fully_redeemed' | 'expired' | string;
}
