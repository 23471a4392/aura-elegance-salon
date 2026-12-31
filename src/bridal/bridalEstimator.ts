import type { BridalContractRecord, BridalMilestoneStep } from '../data/bridalData';

export interface BridalQuoteInput {
  basePackagePriceINR: number;
  additionalGuestsTotalINR: number;
  onLocationOutstationChargesINR: number;
  customHauteHairExtensionChargesINR: number;
  earlyBirdDiscountPercentage: number;
  gstRatePercentage?: number;
}

export interface BridalQuoteResult {
  subtotalINR: number;
  discountAmountINR: number;
  taxableAmountINR: number;
  gstAmountINR: number;
  grandTotalINR: number;
  tokenAdvance25INR: number;
  trialPayment50INR: number;
  finalBalance25INR: number;
}

export function calculateBridalQuote(input: BridalQuoteInput): BridalQuoteResult {
  const safe = (n: number) => (Number.isFinite(n) && n > 0 ? n : 0);
  const subtotalINR = Math.round(
    safe(input.basePackagePriceINR) +
      safe(input.additionalGuestsTotalINR) +
      safe(input.onLocationOutstationChargesINR) +
      safe(input.customHauteHairExtensionChargesINR)
  );
  const discountPct = Math.min(50, Math.max(0, safe(input.earlyBirdDiscountPercentage)));
  const discountAmountINR = Math.round((subtotalINR * discountPct) / 100);
  const taxableAmountINR = Math.max(0, subtotalINR - discountAmountINR);
  const gstPct = input.gstRatePercentage ?? 18;
  const gstAmountINR = Math.round((taxableAmountINR * Math.max(0, gstPct)) / 100);
  const grandTotalINR = taxableAmountINR + gstAmountINR;

  const tokenAdvance25INR = Math.round(grandTotalINR * 0.25);
  const trialPayment50INR = Math.round(grandTotalINR * 0.5);
  const finalBalance25INR = grandTotalINR - tokenAdvance25INR - trialPayment50INR;

  return {
    subtotalINR,
    discountAmountINR,
    taxableAmountINR,
    gstAmountINR,
    grandTotalINR,
    tokenAdvance25INR,
    trialPayment50INR,
    finalBalance25INR,
  };
}

export function computeMilestoneCompletion(milestones: BridalMilestoneStep[]): {
  completed: number;
  total: number;
  percent: number;
  mandatoryPending: string[];
} {
  const total = milestones.length;
  const completed = milestones.filter((m) => m.status === 'completed').length;
  const mandatoryPending = milestones
    .filter((m) => m.isMandatory && m.status !== 'completed')
    .map((m) => m.id);
  return {
    completed,
    total,
    percent: total > 0 ? Math.round((completed / total) * 100) : 0,
    mandatoryPending,
  };
}

export function reconcileBridalContractBalance(contract: BridalContractRecord): {
  grandTotalINR: number;
  paidINR: number;
  balanceDueINR: number;
  isFullySettled: boolean;
} {
  const { grandTotalINR } = contract.pricingSummary;
  const paidINR = Math.max(0, contract.paymentSchedule.totalPaidINR);
  const balanceDueINR = Math.max(0, grandTotalINR - paidINR);
  return {
    grandTotalINR,
    paidINR,
    balanceDueINR,
    isFullySettled: balanceDueINR === 0,
  };
}
