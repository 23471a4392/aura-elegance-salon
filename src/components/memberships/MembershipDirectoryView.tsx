import React, { useState } from 'react';
import { CustomerProfileDetailed } from '../../types/customer';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { SearchBar } from '../ui/SearchBar';
import { formatINR, formatHumanDate, maskPhoneNumber } from '../../utils/formatters';
import { Crown, Sparkles, Gift, CheckCircle2, User, Phone, Eye } from 'lucide-react';

export interface MembershipDirectoryViewProps {
  customers: CustomerProfileDetailed[];
  onSelectCustomer?: (customer: CustomerProfileDetailed) => void;
  onRedeemBenefit?: (customer: CustomerProfileDetailed) => void;
  onRenewPlan?: (customer: CustomerProfileDetailed) => void;
}

export const MembershipDirectoryView: React.FC<MembershipDirectoryViewProps> = ({
  customers,
  onSelectCustomer,
  onRedeemBenefit,
  onRenewPlan,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [tierFilter, setTierFilter] = useState('all');

  const membersOnly = customers.filter(
    (c) => c.membership && c.membership.tier !== 'Standard'
  );

  const filteredMembers = membersOnly.filter((m) => {
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      m.name.toLowerCase().includes(q) ||
      m.phone.toLowerCase().includes(q) ||
      m.homeBranchName.toLowerCase().includes(q);

    const matchesTier = tierFilter === 'all' || m.membership?.tier === tierFilter;

    return matchesSearch && matchesTier;
  });

  return (
    <div className="space-y-6 text-xs">
      {/* Header & KPI Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="p-5 rounded-3xl bg-white border border-[#E8DFC8] shadow-xs space-y-1">
          <span className="text-[10px] uppercase font-bold text-stone-400">Total VIP Members</span>
          <div className="font-serif text-3xl font-bold text-[#8C2D4A]">{membersOnly.length} Active</div>
          <span className="text-[11px] text-emerald-700 font-semibold">Across all 4 Prestige Tiers</span>
        </div>

        <div className="p-5 rounded-3xl bg-white border border-[#E8DFC8] shadow-xs space-y-1">
          <span className="text-[10px] uppercase font-bold text-stone-400">Diamond Imperial VIPs</span>
          <div className="font-serif text-3xl font-bold text-[#D4AF37]">
            {membersOnly.filter((m) => m.membership?.tier === 'Diamond Imperial').length} Guests
          </div>
          <span className="text-[11px] text-stone-500">Highest tier privilege retention</span>
        </div>

        <div className="p-5 rounded-3xl bg-white border border-[#E8DFC8] shadow-xs space-y-1">
          <span className="text-[10px] uppercase font-bold text-stone-400">Annual Membership Revenue</span>
          <div className="font-serif text-3xl font-bold text-stone-900">
            {formatINR(membersOnly.reduce((sum, m) => sum + (m.membership?.annualFee || 0), 0))}
          </div>
          <span className="text-[11px] text-stone-500">Upfront annual subscription cashflow</span>
        </div>

        <div className="p-5 rounded-3xl bg-white border border-[#E8DFC8] shadow-xs space-y-1">
          <span className="text-[10px] uppercase font-bold text-stone-400">Guest Savings Delivered</span>
          <div className="font-serif text-3xl font-bold text-emerald-700">
            {formatINR(membersOnly.reduce((sum, m) => sum + (m.membership?.totalSavedToDate || 0), 0))}
          </div>
          <span className="text-[11px] text-emerald-700 font-semibold">Tier discounts & reward credits</span>
        </div>
      </div>

      {/* Directory Table */}
      <div className="bg-white rounded-3xl border border-[#E8DFC8] p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-[#F3EDE2]">
          <div>
            <h3 className="font-serif font-bold text-lg text-stone-900 flex items-center gap-2">
              <Crown className="w-4 h-4 text-[#D4AF37]" />
              VIP Member Roster & Privilege Benefit Ledger
            </h3>
            <p className="text-xs text-stone-500 mt-0.5">
              Manage member renewals, complimentary ritual allocations, and dedicated stylist pairings
            </p>
          </div>

          <div className="flex items-center gap-2">
            <select
              value={tierFilter}
              onChange={(e) => setTierFilter(e.target.value)}
              className="bg-white border border-[#E8DFC8] rounded-xl px-3 py-1.5 text-xs text-stone-800 outline-none cursor-pointer"
            >
              <option value="all">All VIP Tiers</option>
              <option value="Diamond Imperial">Diamond Imperial</option>
              <option value="Platinum Prestige">Platinum Prestige</option>
              <option value="Gold Glamour">Gold Glamour</option>
              <option value="Silver Sparkle">Silver Sparkle</option>
            </select>
          </div>
        </div>

        <div className="space-y-3">
          {filteredMembers.map((member) => (
            <div
              key={member.id}
              className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E8DFC8] flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-[#E8DFC8] shrink-0"
                />
                <div className="min-w-0 space-y-0.5">
                  <div className="flex items-center gap-2">
                    <strong className="text-stone-900 text-sm truncate">{member.name}</strong>
                    <Badge variant="gold" size="xs" withDot>{member.membership?.tier}</Badge>
                  </div>
                  <p className="text-[11px] text-stone-500 font-mono">
                    {maskPhoneNumber(member.phone)} • Home: {member.homeBranchName}
                  </p>
                  <p className="text-[10px] text-stone-400">
                    Annual Fee: {formatINR(member.membership?.annualFee || 0)} • Saved To Date: <strong className="text-emerald-700">{formatINR(member.membership?.totalSavedToDate || 0)}</strong>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <div className="text-right text-[11px] text-stone-500 pr-2">
                  <div>Reward Wallet: <strong className="text-[#8C2D4A]">{member.loyaltyWallet?.totalPoints || 0} pts</strong></div>
                  <div>Renews on: <strong>{formatHumanDate(member.membership?.expiryDate || '')}</strong></div>
                </div>

                {onRedeemBenefit && (
                  <Button
                    variant="gold"
                    size="xs"
                    onClick={() => onRedeemBenefit(member)}
                  >
                    Redeem Free Ritual
                  </Button>
                )}

                {onSelectCustomer && (
                  <Button
                    variant="outline"
                    size="xs"
                    onClick={() => onSelectCustomer(member)}
                  >
                    Profile
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
