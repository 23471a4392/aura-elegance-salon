import React from 'react';
import {
  LoyaltyTierName,
  LOYALTY_TIER_DEFINITIONS,
  LoyaltyTierDefinition
} from '../../data/loyaltyTiersData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { formatINR } from '../../utils/formatters';
import {
  Crown,
  Sparkles,
  QrCode,
  Share2,
  CheckCircle2,
  ArrowRight,
  TrendingUp,
  Gift,
  Coins
} from 'lucide-react';

export interface TierProgressionTrackerProps {
  customerName?: string;
  membershipId?: string;
  currentTier?: LoyaltyTierName;
  annualSpendINR?: number;
  pointsBalance?: number;
  onInviteFriend?: () => void;
}

export const TierProgressionTracker: React.FC<TierProgressionTrackerProps> = ({
  customerName = 'Ananya Reddy',
  membershipId = 'AE-VIP-99410',
  currentTier = 'Gold Silk',
  annualSpendINR = 112000,
  pointsBalance = 2450,
  onInviteFriend,
}) => {
  const currentTierObj =
    LOYALTY_TIER_DEFINITIONS.find((t) => t.tier === currentTier) || LOYALTY_TIER_DEFINITIONS[1];

  // Next tier logic
  const currentTierIndex = LOYALTY_TIER_DEFINITIONS.findIndex((t) => t.tier === currentTier);
  const nextTierObj: LoyaltyTierDefinition | undefined =
    currentTierIndex < LOYALTY_TIER_DEFINITIONS.length - 1
      ? LOYALTY_TIER_DEFINITIONS[currentTierIndex + 1]
      : undefined;

  const spendNeededForNextTier = nextTierObj
    ? Math.max(0, nextTierObj.annualSpendThresholdINR - annualSpendINR)
    : 0;

  const currentTierSpendFloor = currentTierObj.annualSpendThresholdINR;
  const nextTierSpendCeiling = nextTierObj ? nextTierObj.annualSpendThresholdINR : annualSpendINR;
  const progressPercent = nextTierObj
    ? Math.min(
        100,
        Math.round(
          ((annualSpendINR - currentTierSpendFloor) /
            (nextTierSpendCeiling - currentTierSpendFloor)) *
            100
        )
      )
    : 100;

  return (
    <div className="space-y-6 text-xs">
      {/* Visual Digital Membership Card */}
      <div className={`p-6 rounded-3xl bg-gradient-to-br ${currentTierObj.cardBackgroundCss} text-white shadow-xl border border-white/20 relative overflow-hidden`}>
        {/* Subtle Luxury Card Background Elements */}
        <div className="absolute -right-8 -bottom-8 w-48 h-48 rounded-full bg-white/5 blur-2xl pointer-events-none" />
        <div className="absolute top-0 right-0 p-6 opacity-20 pointer-events-none">
          <Crown className="w-28 h-28 text-[#D4AF37]" />
        </div>

        <div className="relative z-10 space-y-6">
          {/* Card Top */}
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#D4AF37] block">
                Aura Elegance Haute Privileges
              </span>
              <h3 className="font-serif text-2xl font-bold tracking-wide text-white">
                {currentTier}
              </h3>
            </div>

            <div className="p-2 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20">
              <QrCode className="w-8 h-8 text-white" />
            </div>
          </div>

          {/* Card Middle: Patron Details */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-4 border-t border-white/10">
            <div>
              <span className="text-[10px] text-stone-300 uppercase font-bold block">
                Privileged Patron
              </span>
              <strong className="font-serif text-lg tracking-wide text-white block">
                {customerName}
              </strong>
              <span className="text-[11px] font-mono text-[#D4AF37] block">
                {membershipId}
              </span>
            </div>

            <div className="text-left sm:text-right space-y-0.5">
              <span className="text-[10px] text-stone-300 uppercase font-bold block">
                Aura Coins Balance
              </span>
              <div className="font-mono text-2xl font-bold text-[#D4AF37] flex items-center sm:justify-end gap-1">
                <Coins className="w-5 h-5 text-[#D4AF37]" />
                {pointsBalance.toLocaleString()}
              </div>
              <span className="text-[10px] text-stone-300 block">
                Equivalent to ₹{pointsBalance.toLocaleString()} in beauty credits
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Tier Progression Progress Bar */}
      <div className="p-5 rounded-2xl bg-white border border-[#E8DFC8] space-y-3 shadow-xs">
        <div className="flex items-center justify-between">
          <span className="font-serif font-bold text-sm text-stone-900 flex items-center gap-1.5">
            <TrendingUp className="w-4 h-4 text-[#8C2D4A]" />
            Annual Tier Maintenance & Upgrade Tracker
          </span>
          {nextTierObj ? (
            <span className="text-[11px] text-stone-600">
              Spend <strong className="font-mono text-[#8C2D4A]">{formatINR(spendNeededForNextTier)}</strong> more to unlock{' '}
              <strong className="text-stone-900">{nextTierObj.tier}</strong>
            </span>
          ) : (
            <Badge variant="gold" size="xs">
              Highest Imperial Tier Achieved
            </Badge>
          )}
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-[#FAF7F2] border border-[#E8DFC8] h-3 rounded-full overflow-hidden p-0.5">
          <div
            className="bg-gradient-to-r from-[#8C2D4A] via-[#B83E62] to-[#D4AF37] h-full rounded-full transition-all duration-700"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div className="flex justify-between text-[11px] text-stone-500 font-mono">
          <span>Current Spend: {formatINR(annualSpendINR)}</span>
          <span>
            {nextTierObj
              ? `Next Tier Target: ${formatINR(nextTierObj.annualSpendThresholdINR)}`
              : 'Unlimited Privileges'}
          </span>
        </div>
      </div>

      {/* Referral Privilege Bonus Banner */}
      <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E8DFC8] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <Gift className="w-4 h-4 text-[#8C2D4A]" />
            <strong className="font-serif text-sm text-stone-900">
              The Bespoke Circle Referral Privilege
            </strong>
          </div>
          <p className="text-stone-600 text-[11px]">
            Introduce your friends to Aura Elegance. They receive <strong>₹1,500 welcome credit</strong> on their first appointment; you receive <strong>500 Aura Coins</strong> instantly.
          </p>
        </div>

        <Button
          variant="gold"
          size="sm"
          leftIcon={<Share2 className="w-3.5 h-3.5" />}
          onClick={() => {
            onInviteFriend?.();
            alert('Referral invitation link copied to clipboard! (https://auraelegance.com/invite/ANANYA-VIP)');
          }}
        >
          Share Invitation
        </Button>
      </div>
    </div>
  );
};
