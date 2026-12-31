import React, { useState } from 'react';
import { CustomerProfileDetailed } from '../../types/customer';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Gift, CheckCircle2, Sparkles } from 'lucide-react';

export interface MembershipBenefitRedemptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  member: CustomerProfileDetailed | null;
  onConfirmRedemption: (memberId: string, benefitTitle: string) => void;
}

export const MembershipBenefitRedemptionModal: React.FC<MembershipBenefitRedemptionModalProps> = ({
  isOpen,
  onClose,
  member,
  onConfirmRedemption,
}) => {
  if (!isOpen || !member || !member.membership) return null;

  const [selectedBenefit, setSelectedBenefit] = useState<string>('Complimentary Haute Coiffure Blow-Dry (1 of 52)');

  const eligibleBenefits = [
    'Complimentary Haute Coiffure Blow-Dry (1 of 52 Remaining)',
    'Quarterly Complimentary 24K Gold Cellular Facial (1 Remaining)',
    'HydraFacial Platinum MD Vortex Cleanse (Quarterly Quota)',
    'Private VIP Bridal Suite Booking Waiver',
  ];

  const handleConfirm = () => {
    onConfirmRedemption(member.id, selectedBenefit);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="md"
      title="Redeem VIP Membership Complimentary Benefit"
      subtitle={`Member: ${member.name} • Tier: ${member.membership.tier}`}
    >
      <div className="space-y-4 text-xs">
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 space-y-1">
          <span className="font-bold flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-[#D4AF37]" />
            Annual Plan Complimentary Privileges
          </span>
          <p className="text-[11px] leading-relaxed">
            As a <strong>{member.membership.tier}</strong> member, {member.name} is entitled to complimentary treatments with 100% price waiver.
          </p>
        </div>

        <div className="space-y-2">
          <label className="block text-xs font-bold uppercase tracking-wider text-stone-700">
            Select Entitlement to Redeem Today
          </label>
          {eligibleBenefits.map((benefit, idx) => (
            <label
              key={idx}
              className={`p-3 rounded-xl border flex items-center gap-2.5 cursor-pointer transition-all ${
                selectedBenefit === benefit
                  ? 'bg-[#FAF7F2] border-[#8C2D4A] text-stone-900 font-bold'
                  : 'bg-white border-[#E8DFC8] text-stone-700 hover:bg-stone-50'
              }`}
            >
              <input
                type="radio"
                name="benefit"
                checked={selectedBenefit === benefit}
                onChange={() => setSelectedBenefit(benefit)}
                className="text-[#8C2D4A] focus:ring-[#8C2D4A]"
              />
              <span>{benefit}</span>
            </label>
          ))}
        </div>

        <div className="pt-4 border-t border-[#F3EDE2] flex items-center justify-end gap-2">
          <Button type="button" variant="outline" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button type="button" variant="gold" size="sm" onClick={handleConfirm}>
            Redeem & Issue Zero-Bill Voucher
          </Button>
        </div>
      </div>
    </Modal>
  );
};
