import React, { useState, useMemo } from 'react';
import {
  SUPPORTED_CURRENCY_RATES,
  TouristTaxRefundRecord,
  SAMPLE_TOURIST_REFUNDS
} from '../../data/forexRatesData';
import { Modal } from '../ui/Modal';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { formatINR } from '../../utils/formatters';
import {
  Globe,
  Plane,
  FileCheck,
  Printer,
  Sparkles,
  ShieldCheck,
  CreditCard,
  Building2,
  DollarSign
} from 'lucide-react';

export interface TouristGstRefundModalProps {
  isOpen: boolean;
  onClose: () => void;
  invoiceNumber?: string;
  invoiceTotalINR?: number;
  onIssueRefundSlip?: (refund: TouristTaxRefundRecord) => void;
}

export const TouristGstRefundModal: React.FC<TouristGstRefundModalProps> = ({
  isOpen,
  onClose,
  invoiceNumber = 'INV-2026-0814',
  invoiceTotalINR = 48500,
  onIssueRefundSlip,
}) => {
  const [touristName, setTouristName] = useState('Victoria Hastings');
  const [passportNumber, setPassportNumber] = useState('GB9821401B');
  const [issuingCountry, setIssuingCountry] = useState('United Kingdom');
  const [flightNumber, setFlightNumber] = useState('BA 118 (BLR -> LHR)');
  const [targetCurrencyCode, setTargetCurrencyCode] = useState('GBP');

  if (!isOpen) return null;

  // 18% GST calculation (embedded in total): Taxable = Total / 1.18, GST = Total - Taxable
  const gstPaidINR = Math.round(invoiceTotalINR - invoiceTotalINR / 1.18);
  // 85% eligible refund
  const eligibleRefundAmountINR = Math.round(gstPaidINR * 0.85);

  const matchedRate =
    SUPPORTED_CURRENCY_RATES.find((c) => c.code === targetCurrencyCode) ||
    SUPPORTED_CURRENCY_RATES[3];
  const convertedAmount = (eligibleRefundAmountINR * matchedRate.exchangeRateToINR).toFixed(2);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const record: TouristTaxRefundRecord = {
      id: `t-ref-${Date.now()}`,
      invoiceId: 'inv-pos-current',
      invoiceNumber,
      touristName,
      passportNumber,
      issuingCountry,
      flightOrDepartureNumber: flightNumber,
      departureAirport: 'Kempegowda International Airport (BLR)',
      invoiceTotalINR,
      gstPaidINR,
      eligibleRefundAmountINR,
      refundCurrency: targetCurrencyCode,
      refundCurrencyAmount: Number(convertedAmount),
      status: 'pending_customs_endorsement',
      generatedAt: new Date().toISOString(),
    };

    onIssueRefundSlip?.(record);
    alert(`Airport Customs Tax Refund voucher generated for ${touristName}!`);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="lg"
      title="International Tourist GST Refund & Duty-Free Certificate"
      subtitle={`Integrated Customs Endorsement • Invoice: ${invoiceNumber}`}
    >
      <form onSubmit={handleSubmit} className="space-y-6 text-xs text-stone-800">
        {/* Top Info Banner */}
        <div className="p-4 rounded-xl bg-stone-900 text-white flex items-center justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Plane className="w-4 h-4 text-[#D4AF37]" />
              <strong className="font-serif text-sm text-[#D4AF37]">
                Government of India Tourist VAT/GST Refund Scheme
              </strong>
            </div>
            <p className="text-[11px] text-stone-300">
              Eligible for non-resident international visitors departing India within 90 days of purchase.
            </p>
          </div>

          <Badge variant="gold" size="xs">
            BLR Airport Customs
          </Badge>
        </div>

        {/* Tourist Passport & Flight Details */}
        <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-4">
          <h4 className="font-serif font-bold text-sm text-stone-900">
            Visitor Identification & Departure Information
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold text-stone-700 mb-1">
                Tourist Full Legal Name (As in Passport) *
              </label>
              <input
                type="text"
                required
                value={touristName}
                onChange={(e) => setTouristName(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[#E8DFC8] bg-white text-xs font-serif"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-stone-700 mb-1">
                Passport Number *
              </label>
              <input
                type="text"
                required
                value={passportNumber}
                onChange={(e) => setPassportNumber(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[#E8DFC8] bg-white text-xs font-mono uppercase"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-stone-700 mb-1">
                Country of Passport Issuance *
              </label>
              <input
                type="text"
                required
                value={issuingCountry}
                onChange={(e) => setIssuingCountry(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[#E8DFC8] bg-white text-xs"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-stone-700 mb-1">
                Outbound International Flight No. *
              </label>
              <input
                type="text"
                required
                value={flightNumber}
                onChange={(e) => setFlightNumber(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[#E8DFC8] bg-white text-xs"
              />
            </div>
          </div>
        </div>

        {/* Refund Calculations & Currency Conversion */}
        <div className="p-4 rounded-xl bg-white border border-[#E8DFC8] space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="font-serif font-bold text-sm text-stone-900">
              GST Refund Breakdown & Forex Currency
            </h4>
            <select
              value={targetCurrencyCode}
              onChange={(e) => setTargetCurrencyCode(e.target.value)}
              className="px-3 py-1.5 rounded-lg border border-[#E8DFC8] bg-[#FAF7F2] font-bold text-xs"
            >
              {SUPPORTED_CURRENCY_RATES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.flagEmoji} {c.code} ({c.name})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="space-y-0.5">
              <span className="text-stone-400 text-[10px] uppercase font-bold block">Invoice Amount</span>
              <div className="font-mono text-sm font-bold text-stone-900">{formatINR(invoiceTotalINR)}</div>
            </div>

            <div className="space-y-0.5">
              <span className="text-stone-400 text-[10px] uppercase font-bold block">GST Paid @ 18%</span>
              <div className="font-mono text-sm font-bold text-stone-700">{formatINR(gstPaidINR)}</div>
            </div>

            <div className="space-y-0.5">
              <span className="text-stone-400 text-[10px] uppercase font-bold block">Net Refund (INR)</span>
              <div className="font-mono text-sm font-bold text-emerald-700">{formatINR(eligibleRefundAmountINR)}</div>
            </div>

            <div className="space-y-0.5">
              <span className="text-stone-400 text-[10px] uppercase font-bold block">Converted Refund</span>
              <div className="font-mono text-base font-bold text-[#8C2D4A]">
                {matchedRate.symbol} {convertedAmount}
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between pt-3 border-t border-stone-200">
          <Button
            variant="outline"
            size="sm"
            type="button"
            leftIcon={<Printer className="w-4 h-4" />}
            onClick={() => window.print()}
          >
            Print Customs Certificate
          </Button>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" type="button" onClick={onClose}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" type="submit" leftIcon={<FileCheck className="w-4 h-4" />}>
              Issue Customs Refund Slip
            </Button>
          </div>
        </div>
      </form>
    </Modal>
  );
};
