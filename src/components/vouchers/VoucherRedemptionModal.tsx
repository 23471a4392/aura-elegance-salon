import React, { useState } from 'react';
import { GiftVoucherCard } from '../../types/package';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { formatINR } from '../../utils/formatters';
import { Gift, CheckCircle2, AlertCircle } from 'lucide-react';

export interface VoucherRedemptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  voucher?: GiftVoucherCard | null;
  billTotalINR?: number;
  onConfirmRedeem: (voucherCode: string, redeemedAmount: number) => void;
}

export const VoucherRedemptionModal: React.FC<VoucherRedemptionModalProps> = ({
  isOpen,
  onClose,
  voucher,
  billTotalINR = 5000,
  onConfirmRedeem,
}) => {
  if (!isOpen) return null;

  const [code, setCode] = useState(voucher?.voucherCode || '');
  const [balance, setBalance] = useState<number>(voucher?.balanceINR || 3200);
  const [redeemAmount, setRedeemAmount] = useState<number>(
    Math.min(voucher?.balanceINR || 3200, billTotalINR)
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (redeemAmount <= 0 || redeemAmount > balance) return;
    onConfirmRedeem(code, Number(redeemAmount));
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="md"
      title="Redeem Digital Gift Voucher at POS"
      subtitle={`Voucher: ${code || 'Enter Code Below'}`}
    >
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        <Input
          label="Digital Voucher Code"
          value={code}
          onChange={(e) => setCode(e.target.value.toUpperCase())}
          isRequired
          placeholder="AURA-GIFT-..."
        />

        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-bold text-amber-800">Available Gift Credit</span>
            <strong className="font-serif text-lg font-bold text-amber-950">{formatINR(balance)}</strong>
          </div>
          <p className="text-[11px] text-stone-600">
            Bill Total Due: <strong>{formatINR(billTotalINR)}</strong>
          </p>
        </div>

        <Input
          label="Redemption Amount to Deduct (₹)"
          type="number"
          max={Math.min(balance, billTotalINR)}
          value={redeemAmount}
          onChange={(e) => setRedeemAmount(Number(e.target.value))}
          isRequired
        />

        <div className="pt-4 border-t border-[#F3EDE2] flex items-center justify-end gap-2">
          <Button type="button" variant="outline" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="gold" size="sm" leftIcon={<Gift className="w-3.5 h-3.5" />}>
            Apply Credit ({formatINR(redeemAmount)})
          </Button>
        </div>
      </form>
    </Modal>
  );
};
