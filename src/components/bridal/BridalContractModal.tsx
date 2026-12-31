import React, { useState } from 'react';
import { BridalContractRecord, MASTER_BRIDAL_CONTRACTS } from '../../data/bridalData';
import { Modal } from '../ui/Modal';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { formatINR, formatHumanDate } from '../../utils/formatters';
import {
  FileText,
  CheckCircle2,
  Calendar,
  Clock,
  MapPin,
  Sparkles,
  Printer,
  ShieldCheck,
  UserCheck,
  Building2,
  Lock
} from 'lucide-react';

export interface BridalContractModalProps {
  isOpen: boolean;
  onClose: () => void;
  contract?: BridalContractRecord;
  onApproveContract?: (contractId: string) => void;
}

export const BridalContractModal: React.FC<BridalContractModalProps> = ({
  isOpen,
  onClose,
  contract = MASTER_BRIDAL_CONTRACTS[0],
  onApproveContract,
}) => {
  const [isCounterSigned, setIsCounterSigned] = useState(contract.termsAccepted);
  const [managerSignatureName, setManagerSignatureName] = useState('Rajesh Kumar');
  const [isSignOpen, setIsSignOpen] = useState(false);

  if (!isOpen) return null;

  const handleSignContract = () => {
    setIsCounterSigned(true);
    setIsSignOpen(false);
    onApproveContract?.(contract.id);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="2xl"
      title={`Legal Bridal Service Contract • ${contract.contractNumber}`}
      subtitle="Artisanal Couture Service Agreement & Advance Payment Schedule"
    >
      <div className="space-y-6 text-xs text-stone-800">
        {/* Top Header Card */}
        <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="font-serif font-bold text-base text-stone-900">
                {contract.brideName} & {contract.groomName}
              </span>
              <Badge variant="gold" size="xs">
                {contract.bookingBranchName}
              </Badge>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-stone-500 text-[11px]">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-[#8C2D4A]" />
                Wedding Date: <strong>{formatHumanDate(contract.weddingDate)}</strong>
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-[#8C2D4A]" />
                Muhurtham: <strong>{contract.muhurthamTime}</strong>
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#8C2D4A]" />
                Venue: <strong>{contract.venueName}</strong>
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              leftIcon={<Printer className="w-4 h-4" />}
              onClick={handlePrint}
            >
              Print Contract
            </Button>
          </div>
        </div>

        {/* Specialists & Suite Allocation */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-3 rounded-xl bg-white border border-[#E8DFC8] space-y-1">
            <span className="text-[10px] uppercase font-bold text-stone-400">
              Lead Bridal Couturier
            </span>
            <strong className="text-stone-900 block text-xs">
              {contract.leadMakeupArtistName}
            </strong>
            <span className="text-[10px] text-emerald-700 font-semibold">
              HD Airbrush Certified
            </span>
          </div>

          <div className="p-3 rounded-xl bg-white border border-[#E8DFC8] space-y-1">
            <span className="text-[10px] uppercase font-bold text-stone-400">
              Lead Hair Director
            </span>
            <strong className="text-stone-900 block text-xs">
              {contract.leadHairDirectorName}
            </strong>
            <span className="text-[10px] text-emerald-700 font-semibold">
              Balayage & Couture Updo Specialist
            </span>
          </div>

          <div className="p-3 rounded-xl bg-white border border-[#E8DFC8] space-y-1">
            <span className="text-[10px] uppercase font-bold text-stone-400">
              Dedicated Bridal Suite
            </span>
            <strong className="text-[#8C2D4A] block text-xs font-serif">
              {contract.bridalSuiteBooked}
            </strong>
            <span className="text-[10px] text-stone-500 font-medium">
              Private Lounge with Champagne Service
            </span>
          </div>
        </div>

        {/* Entourage Summary Table */}
        <div className="space-y-2">
          <h4 className="font-serif font-bold text-sm text-stone-900">
            Entourage Guest Services Breakdown ({contract.guests.length} Guests)
          </h4>

          <div className="rounded-xl border border-[#E8DFC8] overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-[#FAF7F2] text-stone-700 font-serif border-b border-[#E8DFC8]">
                <tr>
                  <th className="p-2.5">Guest Name</th>
                  <th className="p-2.5">Relationship</th>
                  <th className="p-2.5">Services Assigned</th>
                  <th className="p-2.5 text-right">Cost</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3EDE2]">
                {contract.guests.map((g) => (
                  <tr key={g.id} className="hover:bg-stone-50/50">
                    <td className="p-2.5 font-bold text-stone-900">{g.guestName}</td>
                    <td className="p-2.5 text-stone-600">{g.relationshipToBride}</td>
                    <td className="p-2.5 text-stone-600 text-[11px]">
                      {g.selectedServices.map((s) => s.serviceName).join(' • ')}
                    </td>
                    <td className="p-2.5 text-right font-mono font-bold text-stone-900">
                      {formatINR(g.totalAmountINR)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Financial Quotation & Payment Tranches */}
        <div className="p-4 rounded-xl bg-stone-900 text-white space-y-4">
          <div className="flex items-center justify-between border-b border-stone-800 pb-2">
            <span className="font-serif font-bold text-sm text-[#D4AF37]">
              Financial Schedule & Tranches (SAC 999721)
            </span>
            <span className="font-mono text-xs text-stone-400">
              GST: 18% Applicable
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div>
              <span className="text-stone-400 text-[10px] uppercase font-bold block">Base Package</span>
              <strong className="font-mono text-sm">{formatINR(contract.pricingSummary.basePackagePriceINR)}</strong>
            </div>

            <div>
              <span className="text-stone-400 text-[10px] uppercase font-bold block">Entourage Total</span>
              <strong className="font-mono text-sm">{formatINR(contract.pricingSummary.additionalGuestsTotalINR)}</strong>
            </div>

            <div>
              <span className="text-stone-400 text-[10px] uppercase font-bold block">GST @ 18%</span>
              <strong className="font-mono text-sm text-amber-400">{formatINR(contract.pricingSummary.gstAmountINR)}</strong>
            </div>

            <div>
              <span className="text-stone-400 text-[10px] uppercase font-bold block">Contract Total</span>
              <strong className="font-mono text-base text-[#D4AF37] font-bold">
                {formatINR(contract.pricingSummary.grandTotalINR)}
              </strong>
            </div>
          </div>

          {/* Payment Tranches Details */}
          <div className="pt-3 border-t border-stone-800 grid grid-cols-1 sm:grid-cols-3 gap-3 text-[11px]">
            <div className="p-2.5 rounded-lg bg-stone-800/80 border border-stone-700 space-y-1">
              <div className="flex justify-between items-center">
                <span className="text-stone-400 font-bold">Tranche 1 (25% Token):</span>
                <span className="font-mono text-emerald-400 font-bold">PAID ✅</span>
              </div>
              <div className="font-mono font-bold text-xs">{formatINR(contract.paymentSchedule.tokenAdvance25INR)}</div>
              <div className="text-[10px] text-stone-400">
                UTR: {contract.paymentSchedule.tokenPaymentUtr || 'UTR99881144LEELA'}
              </div>
            </div>

            <div className="p-2.5 rounded-lg bg-stone-800/80 border border-stone-700 space-y-1">
              <div className="flex justify-between items-center">
                <span className="text-stone-400 font-bold">Tranche 2 (50% Trial):</span>
                <span className="font-mono text-emerald-400 font-bold">PAID ✅</span>
              </div>
              <div className="font-mono font-bold text-xs">{formatINR(contract.paymentSchedule.trialPayment50INR)}</div>
              <div className="text-[10px] text-stone-400">
                UTR: {contract.paymentSchedule.trialPaymentUtr || 'UTR99884411TRIAL'}
              </div>
            </div>

            <div className="p-2.5 rounded-lg bg-stone-800/80 border border-stone-700 space-y-1">
              <div className="flex justify-between items-center">
                <span className="text-stone-400 font-bold">Tranche 3 (25% Balance):</span>
                <span className="font-mono text-amber-400 font-bold">DUE ON D-DAY</span>
              </div>
              <div className="font-mono font-bold text-xs">{formatINR(contract.paymentSchedule.finalBalance25INR)}</div>
              <div className="text-[10px] text-stone-400">
                Payable before 08:00 AM on {contract.weddingDate}
              </div>
            </div>
          </div>
        </div>

        {/* Legal Terms & Safeguards */}
        <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-2 text-[11px] text-stone-600">
          <h5 className="font-bold text-stone-900 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#8C2D4A]" />
            Contractual Terms & Salon Operating Safeguards
          </h5>
          <ul className="list-disc pl-4 space-y-1">
            <li>
              <strong>Mandatory Patch Test:</strong> The Bride must undergo a 48-hour chemical patch test prior to any bleach, hair coloring, or chemical lash extensions.
            </li>
            <li>
              <strong>Early Morning Call-Outs:</strong> Call times prior to 06:00 AM incur dedicated concierge and transport arrangements.
            </li>
            <li>
              <strong>Cancellation & Rescheduling:</strong> The 25% token deposit is non-refundable upon reservation of the bridal suite. Cancellation within 14 days of the wedding date requires 50% settlement.
            </li>
            <li>
              <strong>Force Majeure:</strong> In the event of unforeseen venue disruptions, Aura Elegance will dispatch the luxury mobile vanity suite at no additional vehicle fee.
            </li>
          </ul>
        </div>

        {/* Signatures & Execution Status */}
        <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-700" />
              <strong className="text-stone-900">Signed by Patron:</strong>
              <span className="font-serif italic text-stone-700">{contract.signedByClientName}</span>
            </div>
            <p className="text-[11px] text-stone-500">
              Timestamp: {contract.signedAt} • Digital IP & Aadhaar KYC Authenticated
            </p>
          </div>

          <div className="flex items-center gap-3">
            {isCounterSigned ? (
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-100 text-emerald-800 font-bold">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                <span>Counter-Signed by Operations</span>
              </div>
            ) : (
              <Button
                variant="primary"
                size="sm"
                leftIcon={<UserCheck className="w-4 h-4" />}
                onClick={() => setIsSignOpen(true)}
              >
                Sign as Operations Manager
              </Button>
            )}
          </div>
        </div>

        {/* Manager Counter-Sign Modal Form */}
        {isSignOpen && (
          <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 space-y-3 animate-fadeIn">
            <h5 className="font-bold text-stone-900 text-xs">
              Manager Counter-Signature Authorization
            </h5>
            <p className="text-stone-600 text-[11px]">
              Confirming assignment of Lead Couturier Meera Sengupta and reservation of Imperial Gold Royal Suite.
            </p>
            <div className="flex items-center gap-3">
              <input
                type="text"
                value={managerSignatureName}
                onChange={(e) => setManagerSignatureName(e.target.value)}
                className="px-3 py-1.5 rounded-lg border border-amber-200 bg-white text-xs font-serif"
                placeholder="Manager Signature"
              />
              <Button variant="gold" size="xs" onClick={handleSignContract}>
                Execute Contract
              </Button>
              <Button variant="ghost" size="xs" onClick={() => setIsSignOpen(false)}>
                Cancel
              </Button>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
};
