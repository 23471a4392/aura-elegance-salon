import React, { useState } from 'react';
import {
  PrivilegePerkItem,
  PointsTransactionRecord,
  SAMPLE_CLIENT_PERKS,
  SAMPLE_POINTS_HISTORY
} from '../../data/loyaltyTiersData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { formatINR, formatHumanDate } from '../../utils/formatters';
import {
  Award,
  Sparkles,
  CheckCircle2,
  Clock,
  Gift,
  ArrowUpRight,
  ArrowDownLeft,
  Coins,
  History
} from 'lucide-react';

export interface PrivilegePerksDirectoryProps {
  initialPerks?: PrivilegePerkItem[];
  pointsHistory?: PointsTransactionRecord[];
}

export const PrivilegePerksDirectory: React.FC<PrivilegePerksDirectoryProps> = ({
  initialPerks = SAMPLE_CLIENT_PERKS,
  pointsHistory = SAMPLE_POINTS_HISTORY,
}) => {
  const [perks, setPerks] = useState<PrivilegePerkItem[]>(initialPerks);
  const [activeTab, setActiveTab] = useState<'perks' | 'history'>('perks');

  const handleRedeemPerk = (id: string) => {
    setPerks(
      perks.map((p) =>
        p.id === id ? { ...p, isRedeemed: true, validUntil: new Date().toISOString().split('T')[0] } : p
      )
    );
    alert('Privilege redeemed! The voucher has been applied to your salon account.');
  };

  return (
    <div className="space-y-6 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs text-xs">
      {/* Header Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#F3EDE2]">
        <div>
          <h3 className="font-serif font-bold text-xl text-stone-900 flex items-center gap-2">
            <Award className="w-5 h-5 text-[#8C2D4A]" />
            Tier Perks Directory & Points Ledger
          </h3>
          <p className="text-stone-500 mt-1">
            Redeem your unlocked luxury perks and track Aura Coin accruals across treatments and boutique purchases.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('perks')}
            className={`px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer ${
              activeTab === 'perks'
                ? 'bg-[#8C2D4A] text-white shadow-2xs'
                : 'bg-[#FAF7F2] text-stone-600 hover:bg-stone-200'
            }`}
          >
            Tier Perks ({perks.filter((p) => !p.isRedeemed).length} Available)
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer ${
              activeTab === 'history'
                ? 'bg-[#8C2D4A] text-white shadow-2xs'
                : 'bg-[#FAF7F2] text-stone-600 hover:bg-stone-200'
            }`}
          >
            Points Ledger ({pointsHistory.length})
          </button>
        </div>
      </div>

      {/* Tab 1: Perks Roster */}
      {activeTab === 'perks' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {perks.map((perk) => (
            <div
              key={perk.id}
              className={`p-4 rounded-2xl border flex flex-col justify-between space-y-4 transition-all ${
                perk.isRedeemed
                  ? 'bg-stone-50/60 border-stone-200 opacity-70'
                  : 'bg-[#FAF7F2] border-[#E8DFC8] hover:border-[#8C2D4A]'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Badge variant={perk.isRedeemed ? 'stone' : 'gold'} size="xs">
                    {perk.tierRequired}
                  </Badge>
                  <span className="font-mono font-bold text-[#8C2D4A] text-xs">
                    Valued at {formatINR(perk.valuationINR)}
                  </span>
                </div>

                <strong className="font-serif font-bold text-stone-900 text-sm block">
                  {perk.perkTitle}
                </strong>

                <p className="text-stone-600 text-[11px] leading-relaxed">
                  {perk.description}
                </p>
              </div>

              <div className="pt-3 border-t border-[#E8DFC8]/60 flex items-center justify-between">
                <span className="text-[10px] text-stone-400 font-mono">
                  {perk.isRedeemed ? 'Redeemed' : `Valid until ${perk.validUntil}`}
                </span>

                {perk.isRedeemed ? (
                  <span className="text-emerald-700 font-bold text-[11px] flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Claimed
                  </span>
                ) : (
                  <Button
                    variant="primary"
                    size="xs"
                    onClick={() => handleRedeemPerk(perk.id)}
                  >
                    Redeem Perk
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab 2: Points History Ledger */}
      {activeTab === 'history' && (
        <div className="overflow-x-auto rounded-xl border border-[#E8DFC8]">
          <table className="w-full text-left">
            <thead className="bg-[#FAF7F2] text-stone-700 font-serif border-b border-[#E8DFC8]">
              <tr>
                <th className="p-3">Date</th>
                <th className="p-3">Transaction Description</th>
                <th className="p-3">Reference Invoice</th>
                <th className="p-3 text-right">Points Movement</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3EDE2]">
              {pointsHistory.map((tx) => {
                const isCredit = tx.type === 'earned' || tx.type === 'bonus';

                return (
                  <tr key={tx.id} className="hover:bg-stone-50/50">
                    <td className="p-3 font-mono text-stone-600">{tx.date}</td>
                    <td className="p-3">
                      <strong className="text-stone-900 block">{tx.description}</strong>
                      <span className="text-[10px] text-stone-400 uppercase font-bold">
                        {tx.type}
                      </span>
                    </td>
                    <td className="p-3 font-mono text-stone-600 text-[11px]">
                      {tx.referenceInvoiceNo || 'Manual Concierge Adjustment'}
                    </td>
                    <td className="p-3 text-right font-mono font-bold">
                      <span
                        className={`flex items-center justify-end gap-1 ${
                          isCredit ? 'text-emerald-600' : 'text-rose-600'
                        }`}
                      >
                        {isCredit ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownLeft className="w-3.5 h-3.5" />}
                        {isCredit ? `+${tx.points}` : tx.points} Coins
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
