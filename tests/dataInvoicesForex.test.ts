// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { MASTER_POS_INVOICES } from '../src/data/invoicesData';
import { SUPPORTED_CURRENCY_RATES, SAMPLE_TOURIST_REFUNDS } from '../src/data/forexRatesData';

describe('invoices and forex refund catalogs', () => {
  it('validates POS invoice CGST/SGST parity and GSTIN format', () => {
    const numbers = new Set(MASTER_POS_INVOICES.map((i) => i.invoiceNumber));
    expect(numbers.size).toBe(MASTER_POS_INVOICES.length);
    for (const inv of MASTER_POS_INVOICES) {
      expect(inv.branchGstin).toMatch(/^[0-9A-Z]{15}$/);
      expect(inv.lineItems.length).toBeGreaterThan(0);
      for (const li of inv.lineItems) {
        expect(li.cgstAmountINR).toBeCloseTo(li.sgstAmountINR, 1);
        expect(li.totalLineAmountINR).toBeGreaterThan(0);
      }
    }
  });

  it('validates forex rates and tourist GST refund records', () => {
    const inr = SUPPORTED_CURRENCY_RATES.find((c) => c.code === 'INR');
    expect(inr?.exchangeRateToINR).toBe(1);
    for (const r of SUPPORTED_CURRENCY_RATES) {
      expect(r.exchangeRateToINR).toBeGreaterThan(0);
    }
    for (const ref of SAMPLE_TOURIST_REFUNDS) {
      expect(ref.eligibleRefundAmountINR).toBeLessThanOrEqual(ref.gstPaidINR);
    }
  });
});
