import React, { useState } from 'react';
import { TierProgressionTracker } from './TierProgressionTracker';
import { PrivilegePerksDirectory } from './PrivilegePerksDirectory';
import { LOYALTY_TIER_DEFINITIONS } from '../../data/loyaltyTiersData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { formatINR } from '../../utils/formatters';
import {
  Crown,
  Sparkles,
  Award,
  Check,
  Coins,
  ShieldCheck,
  Gift
} from 'lucide-react';

export const LoyaltyConciergeSuite: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'my_tier' | 'compare_tiers'>('my_tier');

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-stone-900 via-[#5B1327] to-[#8C2D4A] text-white shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-white/10 border border-white/20">
              <Crown className="w-5 h-5 text-[#D4AF37]" />
            </div>
            <span className="text-[11px] uppercase tracking-widest text-[#D4AF37] font-bold">
              The Aura Bespoke Circle
            </span>
          </div>
          <h2 className="font-serif text-2xl md:text-3xl font-bold">
            Haute Loyalty & Privileges Atelier
          </h2>
          <p className="text-stone-200 text-xs max-w-2xl leading-relaxed">
            Four tiers of refined elegance. Experience complimentary blowout privileges, private royal sanctuary upgrades, champagne service, and tailored beauty credits across all 5 sanctuaries.
          </p>
        </div>

        {/* Action Toggle */}
        <div className="flex items-center gap-2 bg-white/10 p-1.5 rounded-2xl border border-white/20 shrink-0 text-xs">
          <button
            onClick={() => setActiveTab('my_tier')}
            className={`px-4 py-2 rounded-xl font-bold transition-all cursor-pointer ${
              activeTab === 'my_tier'
                ? 'bg-[#D4AF37] text-stone-900 font-serif'
                : 'text-stone-300 hover:text-white'
            }`}
          >
            My Digital VIP Card
          </button>
          <button
            onClick={() => setActiveTab('compare_tiers')}
            className={`px-4 py-2 rounded-xl font-bold transition-all cursor-pointer ${
              activeTab === 'compare_tiers'
                ? 'bg-[#D4AF37] text-stone-900 font-serif'
                : 'text-stone-300 hover:text-white'
            }`}
          >
            Tier Privileges Matrix
          </button>
        </div>
      </div>

      {activeTab === 'my_tier' && (
        <div className="space-y-6">
          <TierProgressionTracker />
          <PrivilegePerksDirectory />
        </div>
      )}

      {/* Compare Tiers Tab */}
      {activeTab === 'compare_tiers' && (
        <div className="space-y-6 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs text-xs">
          <div className="text-center max-w-xl mx-auto space-y-1 pb-4 border-b border-[#F3EDE2]">
            <h3 className="font-serif font-bold text-xl text-stone-900">
              The 4 Privileged Membership Tiers
            </h3>
            <p className="text-stone-500">
              Annual qualifying spend benchmarks and escalating benefits at Aura Elegance sanctuaries.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {LOYALTY_TIER_DEFINITIONS.map((t) => (
              <div
                key={t.tier}
                className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#E8DFC8] flex flex-col justify-between space-y-4 hover:border-[#8C2D4A] transition-all"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-serif font-bold text-base text-stone-900">
                      {t.tier}
                    </span>
                    <Badge variant={t.tier === 'Imperial Diamond Circle' ? 'purple' : 'gold'} size="xs">
                      {t.pointsAccrualMultiplier}x Points
                    </Badge>
                  </div>

                  <div className="space-y-0.5">
                    <span className="text-[10px] text-stone-400 uppercase font-bold block">
                      Qualifying Annual Spend:
                    </span>
                    <strong className="font-mono text-sm text-[#8C2D4A] block">
                      {t.annualSpendThresholdINR === 0
                        ? 'Complimentary on Signup'
                        : `${formatINR(t.annualSpendThresholdINR)} / Year`}
                    </strong>
                  </div>

                  <div className="pt-2 border-t border-[#E8DFC8]/60 space-y-2 text-[11px] text-stone-700">
                    {t.perks.map((perk, idx) => (
                      <div key={idx} className="flex items-start gap-1.5">
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{perk}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-[#E8DFC8]/60 text-center">
                  <span className="text-[10px] text-stone-400 font-mono block">
                    {t.pointsAccrualMultiplier} Aura Coin per ₹100 spent
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
