export interface CurrencyRate {
  code: string; // 'INR', 'USD', 'EUR', 'GBP', 'AED', 'SGD'
  symbol: string; // '₹', '$', '€', '£', 'AED', 'S$'
  name: string;
  exchangeRateToINR: number; // e.g. 1 USD = 83.5 INR -> 0.01197
  flagEmoji: string;
}

export interface TouristTaxRefundRecord {
  id: string;
  invoiceId: string;
  invoiceNumber: string;
  touristName: string;
  passportNumber: string;
  issuingCountry: string;
  flightOrDepartureNumber: string;
  departureAirport: string;
  invoiceTotalINR: number;
  gstPaidINR: number;
  eligibleRefundAmountINR: number; // Usually 85% of GST paid (after 15% administrative processing fee)
  refundCurrency: string;
  refundCurrencyAmount: number;
  status: 'pending_customs_endorsement' | 'customs_verified' | 'refund_disbursed';
  generatedAt: string;
}

export const SUPPORTED_CURRENCY_RATES: CurrencyRate[] = [
  { code: 'INR', symbol: '₹', name: 'Indian Rupee', exchangeRateToINR: 1.0, flagEmoji: '🇮🇳' },
  { code: 'USD', symbol: '$', name: 'US Dollar', exchangeRateToINR: 0.01198, flagEmoji: '🇺🇸' },
  { code: 'EUR', symbol: '€', name: 'Euro', exchangeRateToINR: 0.01105, flagEmoji: '🇪🇺' },
  { code: 'GBP', symbol: '£', name: 'British Pound', exchangeRateToINR: 0.00945, flagEmoji: '🇬🇧' },
  { code: 'AED', symbol: 'AED', name: 'UAE Dirham', exchangeRateToINR: 0.04395, flagEmoji: '🇦🇪' },
  { code: 'SGD', symbol: 'S$', name: 'Singapore Dollar', exchangeRateToINR: 0.01582, flagEmoji: '🇸🇬' },
];

export const SAMPLE_TOURIST_REFUNDS: TouristTaxRefundRecord[] = [
  {
    id: 't-ref-001',
    invoiceId: 'inv-pos-001',
    invoiceNumber: 'INV-2026-0814',
    touristName: 'Victoria Hastings',
    passportNumber: 'GB9821401B',
    issuingCountry: 'United Kingdom',
    flightOrDepartureNumber: 'BA 118 (BLR -> LHR)',
    departureAirport: 'Kempegowda International Airport (BLR)',
    invoiceTotalINR: 48500,
    gstPaidINR: 7398,
    eligibleRefundAmountINR: 6288,
    refundCurrency: 'GBP',
    refundCurrencyAmount: 59.4,
    status: 'pending_customs_endorsement',
    generatedAt: '2026-09-02T16:45:00Z',
  },
];
