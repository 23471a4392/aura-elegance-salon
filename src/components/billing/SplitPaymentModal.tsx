import React, { useState } from 'react';
import { PaymentTenderSplit, SplitPaymentMethod } from '../../types/billing';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { formatINR } from '../../utils/formatters';
import { CreditCard, Banknote, QrCode, Sparkles, Gift, AlertCircle } from 'lucide-react';

export interface SplitPaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  totalDueINR: number;
  onConfirmSplit: (splits: PaymentTenderSplit[]) => void;
}

export const SplitPaymentModal: React.FC<SplitPaymentModalProps> = ({
  isOpen,
  onClose,
  totalDueINR,
  onConfirmSplit,
}) => {
  if (!isOpen) return null;

  const [upiAmount, setUpiAmount] = useState<number>(0);
  const [upiRef, setUpiRef] = useState<string>('');
  const [cardAmount, setCardAmount] = useState<number>(0);
  const [cardAuth, setCardAuth] = useState<string>('');
  const [cashAmount, setCashAmount] = useState<number>(0);
  const [pointsAmount, setPointsAmount] = useState<number>(0);
  const [giftCardAmount, setGiftCardAmount] = useState<number>(0);
  const [giftCardCode, setGiftCardCode] = useState<string>('');

  const allocatedTotal =
    Number(upiAmount) +
    Number(cardAmount) +
    Number(cashAmount) +
    Number(pointsAmount) +
    Number(giftCardAmount);

  const remainingBalance = totalDueINR - allocatedTotal;

  const handleConfirm = () => {
    if (remainingBalance !== 0) return;

    const splits: PaymentTenderSplit[] = [];
    const timestamp = new Date().toLocaleTimeString();

    if (upiAmount > 0) {
      splits.push({ method: 'upi', amountINR: Number(upiAmount), transactionReference: upiRef, timestamp });
    }
    if (cardAmount > 0) {
      splits.push({ method: 'card', amountINR: Number(cardAmount), transactionReference: cardAuth, timestamp });
    }
    if (cashAmount > 0) {
      splits.push({ method: 'cash', amountINR: Number(cashAmount), timestamp });
    }
    if (pointsAmount > 0) {
      splits.push({ method: 'loyalty_points', amountINR: Number(pointsAmount), timestamp });
    }
    if (giftCardAmount > 0) {
      splits.push({ method: 'gift_voucher', amountINR: Number(giftCardAmount), voucherCodeUsed: giftCardCode, timestamp });
    }

    onConfirmSplit(splits);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="md"
      title="Multi-Tender Split Payment Gateway"
      subtitle={`Allocate total payable bill of ${formatINR(totalDueINR)} across payment modes`}
    >
      <div className="space-y-4 text-xs">
        {/* Balance Status Banner */}
        <div
          className={`p-4 rounded-2xl border flex items-center justify-between ${
            remainingBalance === 0
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : remainingBalance > 0
              ? 'bg-amber-50 border-amber-200 text-amber-900'
              : 'bg-rose-50 border-rose-200 text-rose-900'
          }`}
        >
          <div>
            <span className="text-[10px] uppercase font-bold block">Remaining Unallocated</span>
            <strong className="font-serif text-xl font-bold">{formatINR(Math.abs(remainingBalance))}</strong>
          </div>
          <div className="text-right text-[11px]">
            <div>Total Due: <strong>{formatINR(totalDueINR)}</strong></div>
            <div>Allocated: <strong>{formatINR(allocatedTotal)}</strong></div>
          </div>
        </div>

        {/* Tenders Grid */}
        <div className="space-y-3">
          {/* UPI */}
          <div className="p-3.5 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-stone-900 flex items-center gap-1.5">
                <QrCode className="w-4 h-4 text-[#8C2D4A]" />
                UPI / QR Code Transfer
              </span>
              <button
                type="button"
                onClick={() => setUpiAmount(Math.max(0, remainingBalance + Number(upiAmount)))}
                className="text-[10px] text-[#8C2D4A] hover:underline font-bold"
              >
                Fill Remaining
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Input
                placeholder="Amount (₹)"
                type="number"
                value={upiAmount || ''}
                onChange={(e) => setUpiAmount(Number(e.target.value))}
              />
              <Input
                placeholder="UPI UTR Reference..."
                value={upiRef}
                onChange={(e) => setUpiRef(e.target.value)}
              />
            </div>
          </div>

          {/* Card */}
          <div className="p-3.5 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-stone-900 flex items-center gap-1.5">
                <CreditCard className="w-4 h-4 text-[#8C2D4A]" />
                Credit / Debit Card EDC Terminal
              </span>
              <button
                type="button"
                onClick={() => setCardAmount(Math.max(0, remainingBalance + Number(cardAmount)))}
                className="text-[10px] text-[#8C2D4A] hover:underline font-bold"
              >
                Fill Remaining
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Input
                placeholder="Amount (₹)"
                type="number"
                value={cardAmount || ''}
                onChange={(e) => setCardAmount(Number(e.target.value))}
              />
              <Input
                placeholder="EDC Auth Slip No..."
                value={cardAuth}
                onChange={(e) => setCardAuth(e.target.value)}
              />
            </div>
          </div>

          {/* Cash */}
          <div className="p-3.5 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-stone-900 flex items-center gap-1.5">
                <Banknote className="w-4 h-4 text-emerald-700" />
                Cash Tender
              </span>
              <button
                type="button"
                onClick={() => setCashAmount(Math.max(0, remainingBalance + Number(cashAmount)))}
                className="text-[10px] text-[#8C2D4A] hover:underline font-bold"
              >
                Fill Remaining
              </button>
            </div>
            <Input
              placeholder="Cash Amount Collected (₹)"
              type="number"
              value={cashAmount || ''}
              onChange={(e) => setCashAmount(Number(e.target.value))}
            />
          </div>
        </div>

        {remainingBalance !== 0 && (
          <p className="text-[11px] text-amber-700 font-medium flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>
              {remainingBalance > 0
                ? `Please allocate remaining ${formatINR(remainingBalance)} to complete payment.`
                : `Allocated amount exceeds total due by ${formatINR(Math.abs(remainingBalance))}.`}
            </span>
          </p>
        )}

        <div className="pt-4 border-t border-[#F3EDE2] flex items-center justify-end gap-2">
          <Button variant="outline" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="gold"
            size="sm"
            disabled={remainingBalance !== 0}
            onClick={handleConfirm}
          >
            Confirm Split Tender
          </Button>
        </div>
      </div>
    </Modal>
  );
};
