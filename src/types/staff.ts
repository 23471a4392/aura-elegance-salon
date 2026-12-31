export type StaffDesignation =
  | 'Senior Aesthetician'
  | 'Junior Beautician'
  | 'Hair Couture Director'
  | 'Laser & Dermato Specialist'
  | 'Bridal Master Stylist'
  | 'Nail Art Specialist'
  | 'Wellness & Spa Therapist'
  | 'Front Desk Concierge'
  | 'Assistant Salon Manager'
  | 'General Operations Manager'
  | 'Sterilization & Hygiene Crew'
  | string;

export interface ShiftSchedule {
  id?: string;
  shiftName: string;
  startTime: string; // "09:00 AM"
  endTime: string;   // "06:00 PM"
  breakStartTime?: string; // "01:00 PM"
  breakEndTime?: string;   // "01:45 PM"
  workingDays?: ('Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday')[];
  weeklyOffDays?: ('Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday')[];
  gracePeriodMinutes?: number;
}

export interface StaffCertification {
  id?: string;
  title?: string;
  name?: string;
  issuingAuthority?: string;
  yearIssued?: number;
  expiryYear?: number;
  certificateNumber?: string;
}

export interface CommissionTierBracket {
  minMonthlyRevenueINR: number;
  maxMonthlyRevenueINR: number;
  commissionPercentage: number;
}

export interface MonthlyPaySlip {
  id: string;
  payPeriodMonth?: string;
  month?: string;
  staffName?: string;
  paySlipNumber?: string;
  baseSalaryINR: number;
  serviceRevenueGeneratedINR?: number;
  serviceCommissionINR: number;
  commissionEarnedINR?: number;
  retailSalesIncentiveINR: number;
  retailIncentiveEarnedINR?: number;
  targetAchievementBonusINR: number;
  performanceBonusINR?: number;
  grossEarningsINR: number;
  providentFundDeductionINR?: number;
  pfDeductionINR?: number;
  professionalTaxINR?: number;
  ptDeductionINR?: number;
  totalDeductionsINR?: number;
  leaveDeductionsINR?: number;
  netPayableSalaryINR?: number;
  netSalaryPayableINR?: number;
  isPaid: boolean;
  paymentDate?: string;
  paymentReferenceUTR?: string;
}

export interface StaffPerformanceScorecard {
  staffId?: string;
  month?: string;
  totalServicesPerformed?: number;
  totalAppointmentsCompleted?: number;
  totalRevenueGeneratedINR?: number;
  retailProductsSoldINR?: number;
  averageClientRating?: number;
  averageCustomerRating?: number;
  clientRetentionRatePercentage?: number;
  repeatClientRetentionRatePercentage?: number;
  punctualityScorePercentage?: number;
  attendancePunctualityPercentage?: number;
  completedSanitizationAudits?: number;
  formalAppreciationsCount?: number;
  warningsCount?: number;
  managerAppraisalNotes?: string;
  discretionaryBonusApprovedINR?: number;
}

export interface StaffMemberDetailed {
  id: string;
  employeeCode?: string;
  name: string;
  email: string;
  phone: string;
  designation: StaffDesignation;
  role: 'beautician' | 'receptionist' | 'manager' | 'ceo' | 'cleaning' | 'cleaning_staff';
  specialization?: string;
  specializations?: string[];
  certifiedServices?: string[];
  assignedBranchId?: string;
  assignedBranchName?: string;
  branchId?: string;
  branchName?: string;
  avatarUrl?: string;
  avatar?: string;
  gender?: 'Female' | 'Male' | 'Other';
  dob?: string;
  dateOfJoining?: string;
  joinedDate?: string;
  joiningDate?: string;
  experienceYears?: number;
  workingDays?: string[];
  monthlyTargetRevenueINR?: number;
  emergencyContact?: {
    name: string;
    relationship?: string;
    phone: string;
  };
  schedule?: ShiftSchedule;
  shiftSchedule?: ShiftSchedule;
  certifications?: (StaffCertification | string)[];
  commissionTiers?: CommissionTierBracket[];
  commissionSlabs?: any[];
  monthlySalaryINR?: number;
  baseSalaryINR?: number;
  baseMonthlySalaryINR?: number;
  commissionRatePercentage?: number;
  paySlips?: MonthlyPaySlip[];
  recentScorecards?: StaffPerformanceScorecard[];
  performanceScorecard?: StaffPerformanceScorecard;
  overallRating?: number;
  rating?: number;
  totalClientReviews?: number;
  reviewCount?: number;
  isAvailableToday?: boolean;
  activeStatus?: 'active' | 'on_leave' | 'resigned' | 'terminated';
  isActive?: boolean;
  biometricId?: string;
}

