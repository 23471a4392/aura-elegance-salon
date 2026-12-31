// @vitest-environment node
import { describe, expect, it } from 'vitest';
import {
  HSN_COSMETICS_RETAIL,
  SAC_BEAUTY_PARLOUR_SERVICES,
  calculateLineItemTax,
  computeInvoiceGstSummary,
  extractStateCodeFromGstin,
  isInterstateTransaction,
  isValidGstin,
} from '../src/utils/taxCalculator';

describe('Indian GST Tax Calculator (SAC 999721 / HSN 3304)', () => {
  it('validates GSTIN structure and detects intrastate vs interstate supply', () => {
    expect(isValidGstin('29AABCU9603R1ZM')).toBe(true);
    expect(isValidGstin('INVALID')).toBe(false);
    expect(extractStateCodeFromGstin('27AABCU9603R1ZM')).toBe('27');
    expect(isInterstateTransaction('29AABCU9603R1ZM', '29AABCU9603R1ZM')).toBe(false);
    expect(isInterstateTransaction('27AABCU9603R1ZM', '29AABCU9603R1ZM')).toBe(true);
    expect(isInterstateTransaction(undefined)).toBe(false);
  });

  it('splits CGST/SGST without rounding discrepancies and computes IGST interstate', () => {
    const intra = calculateLineItemTax(1001, SAC_BEAUTY_PARLOUR_SERVICES, false, 18);
    expect(intra.cgstAmount + intra.sgstAmount).toBe(intra.totalTax);
    expect(intra.igstAmount).toBe(0);

    const inter = calculateLineItemTax(1000, HSN_COSMETICS_RETAIL, true, 18);
    expect(inter.igstAmount).toBe(180);
    expect(inter.cgstAmount).toBe(0);

    const summary = computeInvoiceGstSummary([
      {
        id: 'l1',
        type: 'service',
        itemId: 'srv-1',
        name: 'French Balayage',
        hsnOrSacCode: SAC_BEAUTY_PARLOUR_SERVICES,
        quantity: 1,
        unitPriceINR: 5000,
        discountAmountINR: 0,
        taxableAmountINR: 5000,
        gstRatePercentage: 18,
        gstAmountINR: 900,
        totalLineAmountINR: 5900,
      },
      {
        id: 'l2',
        type: 'product',
        itemId: 'prd-1',
        name: 'Hair Serum',
        hsnOrSacCode: HSN_COSMETICS_RETAIL,
        quantity: 1,
        unitPriceINR: 2000,
        discountAmountINR: 0,
        taxableAmountINR: 2000,
        gstRatePercentage: 18,
        gstAmountINR: 360,
        totalLineAmountINR: 2360,
      },
    ]);
    expect(summary.totalTaxableAmountINR).toBe(7000);
    expect(summary.combinedTotalGstINR).toBe(1260);
    expect(summary.breakdownByCode.length).toBe(2);
  });
});
