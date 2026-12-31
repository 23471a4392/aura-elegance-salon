export type MembershipTierName = 'Standard' | 'Silver Sparkle' | 'Gold Glamour' | 'Platinum Prestige' | 'Diamond Imperial';

export interface MembershipBenefit {
  id: string;
  title: string;
  description: string;
  discountPercentage: number;
  freeServicesPerQuarter: string[];
  complimentaryBlowDrys: number;
  priorityBooking: boolean;
  dedicatedStylist: boolean;
  welcomeGiftValue: number;
}

export interface CustomerMembership {
  tier: MembershipTierName;
  startDate: string;
  expiryDate: string;
  isActive: boolean;
  pointsMultiplier: number;
  annualFee: number;
  benefits: MembershipBenefit[];
  totalSavedToDate: number;
}

export interface LoyaltyLedgerEntry {
  id: string;
  date: string;
  type: 'earned' | 'redeemed' | 'expired' | 'bonus' | 'tier_upgrade';
  points: number;
  balanceAfter: number;
  referenceId?: string; // invoice number or booking id
  description: string;
}

export interface CustomerLoyaltyWallet {
  totalPoints: number;
  pointsValueInINR: number;
  lifetimePointsEarned: number;
  lifetimePointsRedeemed: number;
  pointsExpiringSoon: number;
  nextExpiryDate?: string;
  ledger: LoyaltyLedgerEntry[];
}

export type SkinType = 'Oily' | 'Dry' | 'Combination' | 'Sensitive' | 'Normal' | 'Acne-Prone' | 'Mature';
export type HairType = 'Straight' | 'Wavy' | 'Curly' | 'Coily' | 'Fine' | 'Thick' | 'Chemically Treated' | 'Color Treated';
export type ScalpCondition = 'Normal' | 'Dry/Flaky' | 'Oily' | 'Sensitive' | 'Dandruff-Prone';

export interface SkinHairConsultationProfile {
  skinType: SkinType;
  primarySkinConcerns: string[];
  allergies: string[];
  contraindications: string[];
  hairType: HairType;
  scalpCondition: ScalpCondition;
  hairPorosity?: 'Low' | 'Medium' | 'High';
  lastChemicalTreatmentDate?: string;
  preferredProductBrands: string[];
  patchTestRecords: PatchTestRecord[];
  beauticianConsultationNotes: string[];
  lastUpdated: string;
}

export interface PatchTestRecord {
  id: string;
  treatmentName: string;
  productUsed: string;
  testedArea: 'Behind Ear' | 'Inner Forearm' | 'Neck' | 'Back';
  dateTested: string;
  administeredBySpecialistId: string;
  administeredBySpecialistName: string;
  result: 'Negative (Safe)' | 'Mild Erythema' | 'Adverse Reaction (Blocked)';
  notes: string;
  validUntil: string;
}

export interface VisitHistoryRecord {
  id: string;
  date: string;
  branchId: string;
  branchName: string;
  appointmentId: string;
  invoiceId: string;
  servicesTaken: {
    serviceId: string;
    serviceName: string;
    beauticianId: string;
    beauticianName: string;
    pricePaid: number;
    durationMinutes: number;
  }[];
  productsPurchased?: {
    productId: string;
    productName: string;
    quantity: number;
    pricePaid: number;
  }[];
  totalBillAmount: number;
  paymentMethod: string;
  customerRating?: number;
  customerFeedbackNotes?: string;
}

export interface CustomerGiftVoucher {
  id: string;
  voucherCode: string;
  initialAmount: number;
  remainingBalance: number;
  issuedDate: string;
  expiryDate: string;
  purchasedByCustomerName: string;
  recipientEmail?: string;
  status: 'active' | 'fully_redeemed' | 'expired';
}

export interface CustomerProfileDetailed {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  gender: 'Female' | 'Male' | 'Other';
  dob: string;
  anniversaryDate?: string;
  registeredSince: string;
  homeBranchId: string;
  homeBranchName: string;
  address: string;
  pincode: string;
  emergencyContactName?: string;
  emergencyContactPhone?: string;
  membership: CustomerMembership;
  loyaltyWallet: CustomerLoyaltyWallet;
  consultationProfile: SkinHairConsultationProfile;
  favoriteServiceIds: string[];
  preferredSpecialistIds: string[];
  visitHistory: VisitHistoryRecord[];
  activeGiftVouchers: CustomerGiftVoucher[];
  totalVisitsCount: number;
  totalLifetimeSpendINR: number;
  averageTicketSizeINR: number;
  lastVisitDate?: string;
  nextScheduledVisitDate?: string;
  tags: ('VIP' | 'Regular' | 'High-Spender' | 'Bridal' | 'At-Risk' | 'New')[];
  internalStaffNotes?: string;
}

export interface PatchTestCertificationRecord {
  id?: string;
  testId?: string;
  customerId?: string;
  customerName?: string;
  serviceId?: string;
  serviceName?: string;
  treatmentName?: string;
  formulationUsed?: string;
  productUsed?: string;
  testedArea?: string;
  dateTested?: string;
  testConductedAt?: string;
  evaluatedAt?: string;
  administeredBySpecialistId?: string;
  administeredBySpecialistName?: string;
  performedByStaffName?: string;
  resultStatus?: 'Passed' | 'Failed' | 'Pending' | 'passed' | 'failed' | 'pending' | string;
  result?: string;
  reactionObservedNotes?: string;
  notes?: string;
  clientConsentSignatureObtained?: boolean;
  validUntil?: string;
  expiresAt?: string;
}
