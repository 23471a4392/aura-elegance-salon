import { DetailedInvoiceLineItem } from '../types/billing';

export interface GstTaxBreakdown {
  sacOrHsnCode: string;
  description: string;
  taxableValueINR: number;
  gstRatePercentage: number;
  cgstRatePercentage: number;
  cgstAmountINR: number;
  sgstRatePercentage: number;
  sgstAmountINR: number;
  igstRatePercentage: number;
  igstAmountINR: number;
  totalTaxINR: number;
}

export interface InvoiceTaxSummary {
  isInterstate: boolean;
  totalTaxableAmountINR: number;
  totalCgstINR: number;
  totalSgstINR: number;
  totalIgstINR: number;
  combinedTotalGstINR: number;
  effectiveTaxRatePercentage: number;
  breakdownByCode: GstTaxBreakdown[];
  gstComplianceNote: string;
}

export const SAC_BEAUTY_PARLOUR_SERVICES = '999721';
export const SAC_SPA_WELLNESS_SERVICES = '999722';
export const HSN_COSMETICS_RETAIL = '3304';
export const HSN_HAIR_CARE_PREPARATIONS = '3305';
export const HSN_BEAUTY_ACCESSORIES = '9615';

/**
 * Standard GST rate for salon services and cosmetics in India is 18%.
 * CGST = 9%, SGST = 9% for intrastate transactions within Karnataka (State Code: 29).
 */
export const STANDARD_BEAUTY_GST_RATE = 18;
export const KARNATAKA_GST_STATE_CODE = '29';

/**
 * Validates whether an Indian GSTIN is structurally compliant.
 * Format: 2-digit state code + 10-char PAN + 1 entity code + 'Z' + 1 checksum char.
 */
export function isValidGstin(gstin: string): boolean {
  if (!gstin) return false;
  const clean = gstin.trim().toUpperCase();
  const gstinRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
  return gstinRegex.test(clean);
}

/**
 * Extracts state code from GSTIN.
 */
export function extractStateCodeFromGstin(gstin: string): string {
  if (!isValidGstin(gstin)) return KARNATAKA_GST_STATE_CODE;
  return gstin.trim().substring(0, 2);
}

/**
 * Checks if transaction is interstate (e.g., client GSTIN from outside Karnataka).
 */
export function isInterstateTransaction(customerGstin?: string, salonBranchGstin?: string): boolean {
  if (!customerGstin || !isValidGstin(customerGstin)) {
    return false; // B2C POS walk-in transactions in salon are always treated as intrastate
  }
  const salonState = salonBranchGstin && isValidGstin(salonBranchGstin)
    ? extractStateCodeFromGstin(salonBranchGstin)
    : KARNATAKA_GST_STATE_CODE;
  const customerState = extractStateCodeFromGstin(customerGstin);
  return salonState !== customerState;
}

/**
 * Calculates item-level GST breakdown.
 */
export function calculateLineItemTax(
  taxableAmountINR: number,
  hsnOrSacCode: string,
  isInterstate: boolean = false,
  taxRatePercentage: number = STANDARD_BEAUTY_GST_RATE
): {
  cgstAmount: number;
  sgstAmount: number;
  igstAmount: number;
  totalTax: number;
} {
  const safeTaxable = Math.max(0, taxableAmountINR);
  const totalTaxRaw = (safeTaxable * taxRatePercentage) / 100;
  const totalTax = Math.round(totalTaxRaw);

  if (isInterstate) {
    return {
      cgstAmount: 0,
      sgstAmount: 0,
      igstAmount: totalTax,
      totalTax,
    };
  }

  const halfTaxRaw = totalTaxRaw / 2;
  const cgstAmount = Math.round(halfTaxRaw);
  const sgstAmount = totalTax - cgstAmount; // avoid rounding discrepancy

  return {
    cgstAmount,
    sgstAmount,
    igstAmount: 0,
    totalTax,
  };
}

/**
 * Computes complete GST summary across all invoice line items, grouped by HSN/SAC code.
 */
export function computeInvoiceGstSummary(
  items: DetailedInvoiceLineItem[],
  customerGstin?: string,
  salonBranchGstin: string = '29AABCU9603R1ZM'
): InvoiceTaxSummary {
  const isInterstate = isInterstateTransaction(customerGstin, salonBranchGstin);

  const breakdownMap = new Map<string, GstTaxBreakdown>();

  let totalTaxableAmountINR = 0;
  let totalCgstINR = 0;
  let totalSgstINR = 0;
  let totalIgstINR = 0;
  let combinedTotalGstINR = 0;

  for (const item of items) {
    const itemTaxable = Math.max(0, item.taxableAmountINR);
    totalTaxableAmountINR += itemTaxable;

    const code = item.hsnOrSacCode || (item.type === 'service' ? SAC_BEAUTY_PARLOUR_SERVICES : HSN_COSMETICS_RETAIL);
    const taxRate = item.gstRatePercentage || STANDARD_BEAUTY_GST_RATE;

    const lineTax = calculateLineItemTax(itemTaxable, code, isInterstate, taxRate);

    totalCgstINR += lineTax.cgstAmount;
    totalSgstINR += lineTax.sgstAmount;
    totalIgstINR += lineTax.igstAmount;
    combinedTotalGstINR += lineTax.totalTax;

    const existing = breakdownMap.get(code);
    if (existing) {
      existing.taxableValueINR += itemTaxable;
      existing.cgstAmountINR += lineTax.cgstAmount;
      existing.sgstAmountINR += lineTax.sgstAmount;
      existing.igstAmountINR += lineTax.igstAmount;
      existing.totalTaxINR += lineTax.totalTax;
    } else {
      let desc = 'Beauty & Wellness Salon Treatment (SAC 999721)';
      if (code === SAC_SPA_WELLNESS_SERVICES) desc = 'Spa & Physical Wellness (SAC 999722)';
      else if (code.startsWith('3304')) desc = 'Skin Care & Cosmetic Preparations (HSN 3304)';
      else if (code.startsWith('3305')) desc = 'Hair Care Cosmetics & Shampoos (HSN 3305)';
      else if (code.startsWith('9615')) desc = 'Hair Combs & Salon Accessories (HSN 9615)';

      breakdownMap.set(code, {
        sacOrHsnCode: code,
        description: desc,
        taxableValueINR: itemTaxable,
        gstRatePercentage: taxRate,
        cgstRatePercentage: isInterstate ? 0 : taxRate / 2,
        cgstAmountINR: lineTax.cgstAmount,
        sgstRatePercentage: isInterstate ? 0 : taxRate / 2,
        sgstAmountINR: lineTax.sgstAmount,
        igstRatePercentage: isInterstate ? taxRate : 0,
        igstAmountINR: lineTax.igstAmount,
        totalTaxINR: lineTax.totalTax,
      });
    }
  }

  const effectiveTaxRate =
    totalTaxableAmountINR > 0
      ? Number(((combinedTotalGstINR / totalTaxableAmountINR) * 100).toFixed(2))
      : STANDARD_BEAUTY_GST_RATE;

  const gstComplianceNote = isInterstate
    ? 'Interstate Supply subject to Integrated Goods and Services Tax (IGST) at 18%.'
    : 'Intrastate Supply subject to Central GST (CGST 9%) and Karnataka State GST (SGST 9%).';

  return {
    isInterstate,
    totalTaxableAmountINR,
    totalCgstINR,
    totalSgstINR,
    totalIgstINR,
    combinedTotalGstINR,
    effectiveTaxRatePercentage: effectiveTaxRate,
    breakdownByCode: Array.from(breakdownMap.values()),
    gstComplianceNote,
  };
}

/**
 * Formats a currency value to Indian standard notation (e.g. ₹ 4,720.00).
 */
export function formatIndianCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}
