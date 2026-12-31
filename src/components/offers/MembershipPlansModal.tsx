import React from 'react';
import { MembershipPlanDefinition } from '../../data/membershipsData';
import { MEMBERSHIP_PLANS_DATA } from '../../data/membershipsData';
import { Modal } from '../ui/Modal';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { formatINR } from '../../utils/formatters';
import { Crown, Sparkles, Check, CheckCircle2, Star } from 'lucide-react';

export interface MembershipPlansModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentTier?: string;
  onSelectPlan: (plan: MembershipPlanDefinition) => void;
}

export const MembershipPlansModal: React.FC<MembershipPlansModalProps> = ({
  isOpen,
  onClose,
  currentTier = 'Standard',
  onSelectPlan,
}) => {
  if (!isOpen) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="2xl"
      title="Aura Elegance VIP Privilege Memberships"
      subtitle="Unlock year-round complimentary salon services, loyalty multipliers & dedicated master directors"
    >
      <div className="space-y-6 text-xs">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {MEMBERSHIP_PLANS_DATA.map((plan) => {
            const isCurrent = currentTier === plan.tierName;
            const isDiamond = plan.tierName === 'Diamond Imperial';

            return (
              <div
                key={plan.tierName}
                className={`rounded-3xl border bg-white p-5 flex flex-col justify-between space-y-4 transition-all duration-300 relative ${
                  isDiamond
                    ? 'border-[#8C2D4A] shadow-lg ring-2 ring-[#8C2D4A]/20'
                    : 'border-[#E8DFC8] hover:border-stone-400'
                }`}
              >
                {isDiamond && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="px-3 py-0.5 rounded-full bg-[#8C2D4A] text-white text-[10px] font-bold uppercase tracking-wider shadow-xs">
                      Royal Flagship
                    </span>
                  </div>
                )}

                <div className="space-y-3">
                  <div className="space-y-1">
                    <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-md border inline-block ${plan.badgeColor}`}>
                      {plan.tierName}
                    </span>
                    <h4 className="font-serif font-bold text-lg text-stone-900 mt-1">
                      {plan.tierName}
                    </h4>
                    <p className="text-[11px] text-stone-500 leading-snug">
                      {plan.tagline}
                    </p>
                  </div>

                  <div className="py-2 border-y border-[#F3EDE2]">
                    <div className="font-serif text-2xl font-bold text-stone-900">
                      {formatINR(plan.annualFeeINR)}
                      <span className="text-[11px] font-sans font-normal text-stone-400"> / year</span>
                    </div>
                    <span className="text-[10px] text-emerald-700 font-bold block mt-0.5">
                      Includes {formatINR(plan.welcomeGiftHamperValueINR)} Welcome Hamper
                    </span>
                  </div>

                  {/* Highlights */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5 font-bold text-stone-900 text-xs">
                      <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span>{plan.discountPercentage}% Flat Off Treatments</span>
                    </div>

                    <div className="flex items-center gap-1.5 text-stone-700 text-[11px]">
                      <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{plan.pointsMultiplier}x Accelerated Rewards</span>
                    </div>

                    <div className="flex items-center gap-1.5 text-stone-700 text-[11px]">
                      <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{plan.complimentaryBlowDrysPerYear} Complimentary Blow-drys/yr</span>
                    </div>

                    {plan.freeServicesPerQuarter?.map((freeSrv, idx) => (
                      <div key={idx} className="flex items-start gap-1.5 text-stone-600 text-[10px]">
                        <CheckCircle2 className="w-3 h-3 text-[#8C2D4A] shrink-0 mt-0.5" />
                        <span className="truncate">Free: {freeSrv}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-[#F3EDE2]">
                  {isCurrent ? (
                    <span className="w-full block py-2 text-center text-xs font-bold text-emerald-700 bg-emerald-50 rounded-xl border border-emerald-200">
                      Current Active Tier
                    </span>
                  ) : (
                    <Button
                      variant={isDiamond ? 'gold' : 'outline'}
                      size="sm"
                      fullWidth
                      onClick={() => {
                        onSelectPlan(plan);
                        onClose();
                      }}
                    >
                      Enroll in Plan
                    </Button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Modal>
  );
};
