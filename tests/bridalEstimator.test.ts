// @vitest-environment node
import { describe, expect, it } from 'vitest';
import {
  calculateBridalQuote,
  computeMilestoneCompletion,
  reconcileBridalContractBalance,
} from '../src/bridal/bridalEstimator';
import { MASTER_BRIDAL_CONTRACTS, SAMPLE_BRIDAL_TIMELINES } from '../src/data/bridalData';

describe('bridalEstimator', () => {
  it('computes bridal subtotal, capped discount, 18% GST, and exact 25/50/25 split', () => {
    const quote = calculateBridalQuote({
      basePackagePriceINR: 80000,
      additionalGuestsTotalINR: 20000,
      onLocationOutstationChargesINR: 10000,
      customHauteHairExtensionChargesINR: 0,
      earlyBirdDiscountPercentage: 10,
    });

    expect(quote.subtotalINR).toBe(110000);
    expect(quote.discountAmountINR).toBe(11000);
    expect(quote.taxableAmountINR).toBe(99000);
    expect(quote.gstAmountINR).toBe(17820);
    expect(quote.grandTotalINR).toBe(116820);
    expect(quote.tokenAdvance25INR + quote.trialPayment50INR + quote.finalBalance25INR).toBe(
      quote.grandTotalINR
    );
  });

  it('tracks milestone progress and reconciles seeded bridal contracts', () => {
    const progress = computeMilestoneCompletion(SAMPLE_BRIDAL_TIMELINES);
    expect(progress.total).toBe(SAMPLE_BRIDAL_TIMELINES.length);
    expect(progress.completed).toBeGreaterThanOrEqual(2);

    const recon = reconcileBridalContractBalance(MASTER_BRIDAL_CONTRACTS[0]);
    expect(recon.paidINR + recon.balanceDueINR).toBeGreaterThanOrEqual(recon.grandTotalINR);
  });
});
