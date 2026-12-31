import React, { useState } from 'react';
import { GiftVoucherCard } from '../../types/package';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { formatINR } from '../../utils/formatters';
import { Gift, Sparkles, Send, Check } from 'lucide-react';

export interface GiftCardPurchaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPurchase: (voucher: GiftVoucherCard) => void;
  senderDefaultName?: string;
}

export const GiftCardPurchaseModal: React.FC<GiftCardPurchaseModalProps> = ({
  isOpen,
  onClose,
  onPurchase,
  senderDefaultName = 'Valued Guest',
}) => {
  if (!isOpen) return null;

  const [amount, setAmount] = useState<number>(5000);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [senderName, setSenderName] = useState(senderDefaultName);
  const [recipientName, setRecipientName] = useState('');
  const [recipientEmail, setRecipientEmail] = useState('');
  const [message, setMessage] = useState('Wishing you a day of pure relaxation and luxury indulgence at Aura Elegance!');

  const presetAmounts = [2000, 3500, 5000, 10000];

  const handleSelectPreset = (val: number) => {
    setAmount(val);
    setCustomAmount('');
  };

  const handleCustomChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setCustomAmount(val);
    if (val && Number(val) > 0) {
      setAmount(Number(val));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const voucherCode = `AURA-GIFT-${Math.floor(1000 + Math.random() * 9000)}-${Date.now().toString().slice(-4)}`;

    const newVoucher: GiftVoucherCard = {
      id: `gv-${Date.now()}`,
      voucherCode,
      balanceINR: amount,
      issuedDate: new Date().toISOString().split('T')[0],
      expiryDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      senderName,
      recipientName: recipientName || 'Dearest Friend',
      recipientEmail: recipientEmail || 'friend@example.com',
      personalMessage: message,
      status: 'active',
    };

    onPurchase(newVoucher);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="md"
      title="Create Digital Luxury Gift Voucher"
      subtitle="Gift your loved ones a bespoke day of pampering across any Aura Elegance sanctuary"
    >
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        {/* Live Voucher Preview Card */}
        <div className="p-6 rounded-3xl bg-gradient-to-r from-[#8C2D4A] via-[#6E1F36] to-stone-900 text-white shadow-xl relative overflow-hidden space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs text-[#D4AF37] font-bold uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              <span>AURA ELEGANCE GIFT CARD</span>
            </div>
            <Gift className="w-6 h-6 text-[#D4AF37]" />
          </div>

          <div>
            <span className="text-[10px] uppercase font-bold text-stone-300 block">Voucher Credit</span>
            <div className="font-serif text-3xl font-bold text-[#D4AF37] mt-0.5">
              {formatINR(amount)}
            </div>
          </div>

          <div className="pt-2 border-t border-white/20 flex justify-between items-end text-[11px] text-stone-200">
            <div>
              <span className="text-stone-400 block text-[9px] uppercase">To:</span>
              <strong className="text-white">{recipientName || 'Recipient Name'}</strong>
            </div>
            <div>
              <span className="text-stone-400 block text-[9px] uppercase">From:</span>
              <strong className="text-white">{senderName || 'Sender Name'}</strong>
            </div>
            <div className="text-right font-mono text-[10px] text-amber-200">
              Valid for 365 Days
            </div>
          </div>
        </div>

        {/* Preset Amounts */}
        <div className="space-y-1.5">
          <label className="block text-xs font-bold uppercase tracking-wider text-stone-700">
            Select Voucher Amount (₹ INR)
          </label>
          <div className="grid grid-cols-4 gap-2">
            {presetAmounts.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => handleSelectPreset(preset)}
                className={`py-2 text-center text-xs font-bold rounded-xl transition-all ${
                  amount === preset && !customAmount
                    ? 'bg-[#8C2D4A] text-white shadow-xs'
                    : 'bg-white text-stone-800 border border-[#E8DFC8] hover:bg-[#FAF7F2]'
                }`}
              >
                {formatINR(preset)}
              </button>
            ))}
          </div>
          <div className="pt-1">
            <Input
              placeholder="Or enter custom gift amount in ₹..."
              type="number"
              value={customAmount}
              onChange={handleCustomChange}
            />
          </div>
        </div>

        {/* Recipient Details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Input
            label="Recipient Full Name"
            value={recipientName}
            onChange={(e) => setRecipientName(e.target.value)}
            isRequired
            placeholder="e.g. Priya Sen"
          />

          <Input
            label="Recipient Email Address"
            type="email"
            value={recipientEmail}
            onChange={(e) => setRecipientEmail(e.target.value)}
            isRequired
            placeholder="priya@example.com"
          />
        </div>

        <Input
          label="Your Name (Sender)"
          value={senderName}
          onChange={(e) => setSenderName(e.target.value)}
          isRequired
        />

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
            Personal Greeting Note
          </label>
          <textarea
            rows={2}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full text-xs text-stone-900 bg-white border border-[#E8DFC8] rounded-xl p-2.5 outline-none"
          />
        </div>

        <div className="pt-4 border-t border-[#F3EDE2] flex items-center justify-end gap-2">
          <Button type="button" variant="outline" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="gold" size="sm" leftIcon={<Send className="w-3.5 h-3.5" />}>
            Issue Gift Voucher ({formatINR(amount)})
          </Button>
        </div>
      </form>
    </Modal>
  );
};
