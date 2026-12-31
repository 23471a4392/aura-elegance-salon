import React, { useState } from 'react';
import { DetailedGuestFeedbackRecord } from '../../data/sentimentData';
import { Modal } from '../ui/Modal';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { formatINR } from '../../utils/formatters';
import {
  HeartHandshake,
  CheckCircle2,
  Gift,
  PhoneCall,
  FileCheck,
  AlertTriangle
} from 'lucide-react';

export interface DetractorResolutionModalProps {
  isOpen: boolean;
  onClose: () => void;
  feedback?: DetailedGuestFeedbackRecord;
  onResolved?: (updated: DetailedGuestFeedbackRecord) => void;
}

export const DetractorResolutionModal: React.FC<DetractorResolutionModalProps> = ({
  isOpen,
  onClose,
  feedback,
  onResolved,
}) => {
  const [rootCause, setRootCause] = useState('Front Desk Wait Time / Reception Bottleneck');
  const [callbackNotes, setCallbackNotes] = useState(
    'Personally spoke with patron. Apologized for the 20-minute delay. Guest appreciated the prompt outreach.'
  );
  const [voucherAmount, setVoucherAmount] = useState<number>(2500);

  if (!isOpen || !feedback) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const updated: DetailedGuestFeedbackRecord = {
      ...feedback,
      resolutionStatus: 'remedied_voucher_issued',
      remedialActionNotes: `${rootCause}: ${callbackNotes}. Issued ₹${voucherAmount} Remedial Voucher.`,
      managerSignOff: 'Rajesh Kumar (Operations Director)',
    };

    onResolved?.(updated);
    alert(`Detractor feedback resolved! Remedial gift voucher of ${formatINR(voucherAmount)} credited to ${feedback.customerName}'s account.`);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="lg"
      title="Guest Recovery & Detractor Remediation Protocol"
      subtitle={`Resolving Feedback #${feedback.feedbackNumber} • Patron: ${feedback.customerName}`}
    >
      <form onSubmit={handleSubmit} className="space-y-4 text-xs text-stone-800">
        <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-950 space-y-1">
          <div className="flex items-center justify-between font-bold">
            <span>Client Feedback (Rating: {feedback.npsScore}/10)</span>
            <Badge variant="danger" size="xs">Escalated Detractor</Badge>
          </div>
          <p className="text-[11px] text-stone-700 italic">
            "{feedback.clientReviewText}"
          </p>
        </div>

        <div className="space-y-3">
          <div>
            <label className="block text-[11px] font-bold text-stone-700 mb-1">
              Identified Root Cause *
            </label>
            <select
              value={rootCause}
              onChange={(e) => setRootCause(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#E8DFC8] bg-white text-xs font-medium"
            >
              <option value="Front Desk Wait Time / Reception Bottleneck">Front Desk Wait Time / Reception Bottleneck</option>
              <option value="Hair Tone / Formulation Color Adjustment">Hair Tone / Formulation Color Adjustment</option>
              <option value="Specialist Chair Turnover Delay">Specialist Chair Turnover Delay</option>
              <option value="Sanctuary Pantry Beverage Timing">Sanctuary Pantry Beverage Timing</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-stone-700 mb-1">
              Manager Phone Outreach Log *
            </label>
            <textarea
              rows={3}
              required
              value={callbackNotes}
              onChange={(e) => setCallbackNotes(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#E8DFC8] bg-white text-xs leading-relaxed"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-stone-700 mb-1">
              Goodwill Remedy Gift Voucher (INR) *
            </label>
            <input
              type="number"
              required
              value={voucherAmount}
              onChange={(e) => setVoucherAmount(Number(e.target.value))}
              className="w-full px-3 py-1.5 rounded-lg border border-[#E8DFC8] bg-[#FAF7F2] font-mono font-bold text-sm text-[#8C2D4A]"
            />
            <span className="text-[10px] text-stone-400">
              Valid for 90 days on all ritual services at any Bengaluru branch.
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-stone-200">
          <Button variant="ghost" size="sm" type="button" onClick={onClose}>
            Cancel
          </Button>

          <Button variant="primary" size="sm" type="submit" leftIcon={<HeartHandshake className="w-4 h-4" />}>
            Finalize Recovery & Dispatch Voucher
          </Button>
        </div>
      </form>
    </Modal>
  );
};
