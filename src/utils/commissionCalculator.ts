import { StaffMemberDetailed, MonthlyPaySlip, CommissionTierBracket } from '../types/staff';

export interface StaffEarningsBreakdown {
  staffId: string;
  staffName: string;
  designation: string;
  baseSalaryINR: number;
  monthlyServiceRevenueINR: number;
  effectiveCommissionRatePercentage: number;
  serviceCommissionINR: number;
  retailSalesRevenueINR: number;
  retailIncentivePercentage: number;
  retailSalesIncentiveINR: number;
  targetRevenueINR: number;
  targetAchieved: boolean;
  targetBonusINR: number;
  totalGrossEarningsINR: number;
  pfDeductionINR: number;
  professionalTaxINR: number;
  leaveDeductionsINR: number;
  totalDeductionsINR: number;
  netPayableINR: number;
  bracketBreakdown: {
    bracketLabel: string;
    revenueInBracketINR: number;
    ratePercentage: number;
    earnedCommissionINR: number;
  }[];
}

export const KARNATAKA_PROFESSIONAL_TAX_MONTHLY = 200; // ₹200 PT in Karnataka for salary > ₹15,000
export const STANDARD_PF_DEDUCTION_MONTHLY = 1800;     // Standard EPF deduction
export const RETAIL_SALES_INCENTIVE_RATE = 10;         // 10% of cosmetics retail sales

export const DEFAULT_COMMISSION_TIERS: CommissionTierBracket[] = [
  { minMonthlyRevenueINR: 0, maxMonthlyRevenueINR: 50000, commissionPercentage: 10 },
  { minMonthlyRevenueINR: 50001, maxMonthlyRevenueINR: 100000, commissionPercentage: 15 },
  { minMonthlyRevenueINR: 100001, maxMonthlyRevenueINR: 200000, commissionPercentage: 20 },
  { minMonthlyRevenueINR: 200001, maxMonthlyRevenueINR: 9999999, commissionPercentage: 25 },
];

/**
 * Computes tiered commission across revenue brackets (progressive slab calculation).
 */
export function calculateTieredServiceCommission(
  monthlyServiceRevenueINR: number,
  tiers: CommissionTierBracket[] = DEFAULT_COMMISSION_TIERS
): {
  totalCommissionINR: number;
  effectiveRatePercentage: number;
  bracketBreakdown: {
    bracketLabel: string;
    revenueInBracketINR: number;
    ratePercentage: number;
    earnedCommissionINR: number;
  }[];
} {
  let totalCommissionINR = 0;
  const bracketBreakdown: {
    bracketLabel: string;
    revenueInBracketINR: number;
    ratePercentage: number;
    earnedCommissionINR: number;
  }[] = [];

  for (const tier of tiers) {
    if (monthlyServiceRevenueINR > tier.minMonthlyRevenueINR) {
      const taxableInThisBracket = Math.min(
        monthlyServiceRevenueINR,
        tier.maxMonthlyRevenueINR
      ) - tier.minMonthlyRevenueINR;

      const commissionInBracket = Math.round((taxableInThisBracket * tier.commissionPercentage) / 100);
      totalCommissionINR += commissionInBracket;

      bracketBreakdown.push({
        bracketLabel: `₹${(tier.minMonthlyRevenueINR / 1000).toFixed(0)}k - ₹${tier.maxMonthlyRevenueINR > 1000000 ? 'Above' : (tier.maxMonthlyRevenueINR / 1000).toFixed(0) + 'k'}`,
        revenueInBracketINR: taxableInThisBracket,
        ratePercentage: tier.commissionPercentage,
        earnedCommissionINR: commissionInBracket,
      });
    }
  }

  const effectiveRatePercentage =
    monthlyServiceRevenueINR > 0
      ? Number(((totalCommissionINR / monthlyServiceRevenueINR) * 100).toFixed(1))
      : 0;

  return {
    totalCommissionINR,
    effectiveRatePercentage,
    bracketBreakdown,
  };
}

/**
 * Computes full monthly payroll and earnings for a staff specialist.
 */
export function computeMonthlyStaffPayroll(
  staff: StaffMemberDetailed,
  serviceRevenueINR: number,
  retailRevenueINR: number,
  unpaidLeaveDays: number = 0,
  monthlyTargetINR: number = 150000
): StaffEarningsBreakdown {
  const baseSalaryINR = Math.max(0, staff.monthlySalaryINR || 28000);
  const safeServiceRev = Math.max(0, Number.isFinite(serviceRevenueINR) ? serviceRevenueINR : 0);
  const safeRetailRev = Math.max(0, Number.isFinite(retailRevenueINR) ? retailRevenueINR : 0);
  const safeUnpaidDays = Math.max(0, Number.isFinite(unpaidLeaveDays) ? unpaidLeaveDays : 0);

  const commissionResult = calculateTieredServiceCommission(
    safeServiceRev,
    staff.commissionTiers && staff.commissionTiers.length > 0 ? staff.commissionTiers : DEFAULT_COMMISSION_TIERS
  );

  const retailSalesIncentiveINR = Math.round((safeRetailRev * RETAIL_SALES_INCENTIVE_RATE) / 100);

  const targetAchieved = safeServiceRev >= monthlyTargetINR;
  const targetBonusINR = targetAchieved ? 5000 : 0;

  const totalGrossEarningsINR = baseSalaryINR + commissionResult.totalCommissionINR + retailSalesIncentiveINR + targetBonusINR;

  const pfDeductionINR = baseSalaryINR > 15000 ? STANDARD_PF_DEDUCTION_MONTHLY : 0;
  const professionalTaxINR = baseSalaryINR > 15000 ? KARNATAKA_PROFESSIONAL_TAX_MONTHLY : 0;

  // Unpaid leave deduction (base salary / 26 working days * unpaid days)
  const perDayBase = baseSalaryINR / 26;
  const leaveDeductionsINR = Math.round(perDayBase * safeUnpaidDays);

  const totalDeductionsINR = pfDeductionINR + professionalTaxINR + leaveDeductionsINR;
  const netPayableINR = Math.max(0, totalGrossEarningsINR - totalDeductionsINR);

  return {
    staffId: staff.id,
    staffName: staff.name,
    designation: staff.designation,
    baseSalaryINR,
    monthlyServiceRevenueINR: safeServiceRev,
    effectiveCommissionRatePercentage: commissionResult.effectiveRatePercentage,
    serviceCommissionINR: commissionResult.totalCommissionINR,
    retailSalesRevenueINR: safeRetailRev,
    retailIncentivePercentage: RETAIL_SALES_INCENTIVE_RATE,
    retailSalesIncentiveINR,
    targetRevenueINR: monthlyTargetINR,
    targetAchieved,
    targetBonusINR,
    totalGrossEarningsINR,
    pfDeductionINR,
    professionalTaxINR,
    leaveDeductionsINR,
    totalDeductionsINR,
    netPayableINR,
    bracketBreakdown: commissionResult.bracketBreakdown,
  };
}

/**
 * Creates an official MonthlyPaySlip object from an earnings breakdown or staff parameters.
 */
export function generatePaySlipRecord(
  earnings: StaffEarningsBreakdown,
  payPeriodMonth: string,
  isPaid: boolean = false
): MonthlyPaySlip {
  return {
    id: `slip-${Date.now()}-${earnings.staffId.substring(0, 5)}`,
    paySlipNumber: `PAY-2026-${Math.floor(1000 + Math.random() * 9000)}`,
    payPeriodMonth,
    month: payPeriodMonth,
    staffName: earnings.staffName,
    baseSalaryINR: earnings.baseSalaryINR,
    serviceRevenueGeneratedINR: earnings.monthlyServiceRevenueINR,
    serviceCommissionINR: earnings.serviceCommissionINR,
    commissionEarnedINR: earnings.serviceCommissionINR,
    retailSalesIncentiveINR: earnings.retailSalesIncentiveINR,
    retailIncentiveEarnedINR: earnings.retailSalesIncentiveINR,
    targetAchievementBonusINR: earnings.targetBonusINR,
    performanceBonusINR: earnings.targetBonusINR,
    grossEarningsINR: earnings.totalGrossEarningsINR,
    providentFundDeductionINR: earnings.pfDeductionINR,
    pfDeductionINR: earnings.pfDeductionINR,
    professionalTaxINR: earnings.professionalTaxINR,
    ptDeductionINR: earnings.professionalTaxINR,
    leaveDeductionsINR: earnings.leaveDeductionsINR,
    totalDeductionsINR: earnings.totalDeductionsINR,
    netPayableSalaryINR: earnings.netPayableINR,
    netSalaryPayableINR: earnings.netPayableINR,
    isPaid,
    paymentDate: isPaid ? new Date().toISOString().split('T')[0] : undefined,
    paymentReferenceUTR: isPaid ? `UTR${Date.now()}SALON` : undefined,
  };
}

export function generateStaffMonthlyPaySlip(
  staffOrEarnings: StaffMemberDetailed | StaffEarningsBreakdown,
  payPeriodMonth: string = '2026-08',
  serviceRevenueINR: number = 220000,
  retailRevenueINR: number = 35000,
  unpaidLeaveDaysOrCompleted: number = 0,
  monthlyTargetINR: number = 150000
): MonthlyPaySlip {
  if ('totalGrossEarningsINR' in staffOrEarnings) {
    return generatePaySlipRecord(staffOrEarnings, payPeriodMonth);
  }

  const earnings = computeMonthlyStaffPayroll(
    staffOrEarnings,
    serviceRevenueINR,
    retailRevenueINR,
    Math.max(0, unpaidLeaveDaysOrCompleted),
    monthlyTargetINR
  );

  return generatePaySlipRecord(earnings, payPeriodMonth);
}

