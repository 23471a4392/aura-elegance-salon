import React from 'react';
import { CustomerProfileDetailed } from '../../types/customer';
import { PromoCoupon } from '../../types/package';
import { evaluateTierProgression } from '../../utils/loyaltyCalculator';
import { formatINR, formatHumanDate } from '../../utils/formatters';
import { Sparkles, Trophy, Gift, ArrowRight, CheckCircle2, Ticket } from 'lucide-react';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';

export interface CustomerLoyaltyViewProps {
  customer: CustomerProfileDetailed;
  availableCoupons: PromoCoupon[];
  onApplyCoupon?: (coupon: PromoCoupon) => void;
  onUpgradeTierClick?: () => void;
}

export const CustomerLoyaltyView: React.FC<CustomerLoyaltyViewProps> = ({
  customer,
  availableCoupons,
  onApplyCoupon,
  onUpgradeTierClick,
}) => {
  const progression = evaluateTierProgression(
    customer.totalLifetimeSpendINR,
    customer.membership?.tier
  );

  return (
    <div className="space-y-6">
      {/* Hero Points Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-amber-50 via-[#FAF7F2] to-amber-100/60 border border-[#D4AF37]/50 shadow-sm relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-[#D4AF37]/20 text-[#8C2D4A] border border-[#D4AF37]/30">
              Aura Privilege Rewards
            </span>
            <h2 className="font-serif text-3xl font-bold text-stone-900 mt-2">
              {customer.loyaltyWallet?.totalPoints || 0}{' '}
              <span className="text-base font-sans font-normal text-stone-600">
                Reward Points (Worth {formatINR(customer.loyaltyWallet?.pointsValueInINR || 0)})
              </span>
            </h2>
            <p className="text-xs text-stone-600 mt-1">
              Earn <strong>{customer.membership?.pointsMultiplier || 1.0}x Points</strong> on every service & cosmetic purchase. Redeem directly as cash discount at checkout!
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-4 rounded-2xl bg-white/80 border border-[#E8DFC8] text-center shadow-xs">
              <span className="text-[9px] uppercase font-bold text-stone-400 block">Current Tier</span>
              <strong className="font-serif text-sm font-bold text-[#8C2D4A] block mt-0.5">
                {customer.membership?.tier || 'Standard'}
              </strong>
            </div>
            {onUpgradeTierClick && (
              <Button variant="gold" size="sm" onClick={onUpgradeTierClick}>
                Explore VIP Tiers
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Tier Progression Progress Bar */}
      <div className="p-6 bg-white rounded-2xl border border-[#E8DFC8] shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="font-serif font-bold text-base text-stone-900 flex items-center gap-2">
              <Trophy className="w-4 h-4 text-[#D4AF37]" />
              Annual Tier Progression
            </h4>
            <p className="text-xs text-stone-500 mt-0.5">
              Annual Spend: <strong>{formatINR(progression.annualSpendToDateINR)}</strong>
            </p>
          </div>
          {progression.nextTier && (
            <span className="text-xs font-semibold text-[#8C2D4A]">
              Spend {formatINR(progression.amountNeededToUpgradeINR || 0)} more to reach{' '}
              <strong>{progression.nextTier}</strong>
            </span>
          )}
        </div>

        {/* Visual Track */}
        <div className="w-full bg-stone-100 rounded-full h-3.5 p-0.5 border border-stone-200">
          <div
            className="bg-gradient-to-r from-[#D4AF37] to-[#8C2D4A] h-full rounded-full transition-all duration-500"
            style={{ width: `${Math.max(5, progression.progressPercentage)}%` }}
          />
        </div>

        <div className="flex justify-between text-[11px] text-stone-400 font-mono">
          <span>{progression.currentTier}</span>
          <span>{progression.progressPercentage}% Completed</span>
          <span>{progression.nextTier || 'Highest Tier'}</span>
        </div>

        {/* Benefits Checklist */}
        <div className="pt-3 border-t border-stone-100">
          <h5 className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-2">
            Your {progression.currentTier} Privileges:
          </h5>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-stone-700">
            {progression.tierBenefitsSummary.map((b, i) => (
              <div key={i} className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>{b}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Available Coupons You Can Use Right Now */}
      <div className="space-y-3">
        <h4 className="font-serif font-bold text-base text-stone-900 flex items-center gap-2">
          <Ticket className="w-4 h-4 text-[#8C2D4A]" />
          Active Exclusive Coupons For You
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {availableCoupons.map((coupon) => (
            <div
              key={coupon.id}
              className="p-4 rounded-2xl bg-white border border-[#E8DFC8] hover:border-[#8C2D4A]/50 transition-all flex items-center justify-between gap-3 group"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono font-extrabold text-sm text-[#8C2D4A] px-2 py-0.5 rounded-lg bg-[#FAF7F2] border border-[#E8DFC8]">
                    {coupon.code}
                  </span>
                  <Badge variant="success" size="xs">
                    {coupon.discountType === 'percentage'
                      ? `${coupon.discountValue}% OFF`
                      : `₹${coupon.discountValue} OFF`}
                  </Badge>
                </div>
                <h5 className="font-bold text-xs text-stone-900">{coupon.title}</h5>
                <p className="text-[11px] text-stone-500 leading-tight">
                  Min spend {formatINR(coupon.minimumOrderSpendINR)} • Valid till {formatHumanDate(coupon.validUntil)}
                </p>
              </div>

              {onApplyCoupon && (
                <Button
                  variant="outline"
                  size="xs"
                  onClick={() => onApplyCoupon(coupon)}
                  className="shrink-0"
                >
                  Apply
                </Button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
