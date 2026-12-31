export type POSBillStatus = 'draft' | 'in_progress' | 'final' | 'paid' | 'partially_refunded' | 'refunded' | 'void';

export type SplitPaymentMethod = 'cash' | 'card' | 'upi' | 'loyalty_points' | 'gift_voucher' | 'bank_transfer';

export interface PaymentTenderSplit {
  method: SplitPaymentMethod;
  amountINR: number;
  transactionReference?: string; // UPI UTR or Card auth code
  pointsRedeemed?: number;
  voucherCodeUsed?: string;
  timestamp: string;
}

export interface DetailedInvoiceLineItem {
  id: string;
  type: 'service' | 'product' | 'package_bundle';
  code: string;
  name: string;
  hsnOrSacCode: string; // SAC 999721 or HSN 3304
  quantity: number;
  unitPriceINR: number;
  discountPercentage: number;
  discountAmountINR: number;
  taxableAmountINR: number;
  gstRatePercentage: number; // 18%
  cgstAmountINR: number; // 9%
  sgstAmountINR: number; // 9%
  totalLineAmountINR: number;
  servicedBySpecialistId?: string;
  servicedBySpecialistName?: string;
  specialistName?: string;
}

export interface CreditNoteRecord {
  id: string;
  creditNoteNumber: string; // e.g. "CN-2026-0042"
  originalInvoiceNumber: string;
  customerId: string;
  customerName: string;
  issueDate: string;
  refundAmountINR: number;
  reason: string;
  authorizedByManagerName: string;
}

export interface DetailedPOSInvoice {
  id: string;
  invoiceNumber: string; // e.g. "INV-AE-2026-0914"
  branchId: string;
  branchName: string;
  branchAddress: string;
  branchGstin: string; // e.g. "29AABCU9603R1ZM"
  customerId: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  customerGstin?: string; // B2B client if any
  appointmentId?: string;
  cashierStaffId: string;
  cashierStaffName: string;
  lineItems: DetailedInvoiceLineItem[];
  subtotalGrossINR: number;
  itemLevelDiscountsINR: number;
  couponCodeApplied?: string;
  couponDiscountINR: number;
  membershipDiscountINR: number;
  loyaltyPointsRedeemed: number;
  loyaltyPointsDiscountINR: number;
  totalTaxableAmountINR: number;
  cgstTotalINR: number;
  sgstTotalINR: number;
  totalGstAmountINR: number;
  staffTipAmountINR: number;
  roundOffINR: number;
  grandTotalINR: number;
  status: POSBillStatus;
  paymentSplits: PaymentTenderSplit[];
  amountPaidINR: number;
  balanceDueINR: number;
  customerNotes?: string;
  createdAt: string;
  paidAt?: string;
  creditNotes?: CreditNoteRecord[];
  qrCodeVerificationPayload: string;
  printNotes?: string;
}
