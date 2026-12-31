import React, { useState } from 'react';
import { GiftVoucherCard } from '../../types/package';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { SearchBar } from '../ui/SearchBar';
import { formatINR, formatHumanDate } from '../../utils/formatters';
import { Gift, Sparkles, CheckCircle2, Plus, Eye, Tag } from 'lucide-react';

export interface VoucherDirectoryViewProps {
  vouchers?: GiftVoucherCard[];
  onOpenIssueModal?: () => void;
  onRedeemModal?: (voucher: GiftVoucherCard) => void;
}

export const VoucherDirectoryView: React.FC<VoucherDirectoryViewProps> = ({
  vouchers = [
    {
      id: 'gv-01',
      voucherCode: 'AURA-GIFT-8890-4102',
      balanceINR: 3200,
      issuedDate: '2026-08-14',
      expiryDate: '2027-08-14',
      senderName: 'Rohan Deshmukh',
      recipientName: 'Ananya Deshmukh',
      recipientEmail: 'customer@example.com',
      personalMessage: 'Happy Birthday darling! Pamper yourself at Aura.',
      status: 'active',
    },
    {
      id: 'gv-02',
      voucherCode: 'AURA-GIFT-5521-9980',
      balanceINR: 5000,
      issuedDate: '2026-08-20',
      expiryDate: '2027-08-20',
      senderName: 'Vikram Sengupta',
      recipientName: 'Meera Sengupta',
      recipientEmail: 'meera.s@gmail.com',
      personalMessage: 'Enjoy the HydraFacial session!',
      status: 'active',
    },
    {
      id: 'gv-03',
      voucherCode: 'AURA-GIFT-1100-3310',
      balanceINR: 0,
      issuedDate: '2026-07-01',
      expiryDate: '2027-07-01',
      senderName: 'Amit Varma',
      recipientName: 'Pooja Varma',
      recipientEmail: 'pooja@example.com',
      personalMessage: 'Relaxing weekend spa treat.',
      status: 'fully_redeemed',
    },
  ],
  onOpenIssueModal,
  onRedeemModal,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredVouchers = vouchers.filter((v) => {
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      v.voucherCode.toLowerCase().includes(q) ||
      v.recipientName.toLowerCase().includes(q) ||
      v.senderName.toLowerCase().includes(q);

    const matchesStatus = statusFilter === 'all' || v.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6 text-xs">
      {/* KPI Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-3xl bg-white border border-[#E8DFC8] shadow-xs space-y-1">
          <span className="text-[10px] uppercase font-bold text-stone-400">Total Gift Vouchers Issued</span>
          <div className="font-serif text-3xl font-bold text-stone-900">{vouchers.length} Cards</div>
          <span className="text-[11px] text-stone-500">100% digital instant issuance</span>
        </div>

        <div className="p-5 rounded-3xl bg-white border border-[#E8DFC8] shadow-xs space-y-1">
          <span className="text-[10px] uppercase font-bold text-stone-400">Active Unredeemed Balance</span>
          <div className="font-serif text-3xl font-bold text-[#8C2D4A]">
            {formatINR(vouchers.reduce((sum, v) => sum + v.balanceINR, 0))}
          </div>
          <span className="text-[11px] text-emerald-700 font-semibold">Pre-paid salon float liability</span>
        </div>

        <div className="p-5 rounded-3xl bg-white border border-[#E8DFC8] shadow-xs space-y-1">
          <span className="text-[10px] uppercase font-bold text-stone-400">Average Gift Denomination</span>
          <div className="font-serif text-3xl font-bold text-stone-900">₹4,400</div>
          <span className="text-[11px] text-stone-500">High gift propensity among guests</span>
        </div>
      </div>

      {/* Directory & Toolbar */}
      <div className="bg-white rounded-3xl border border-[#E8DFC8] p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-[#F3EDE2]">
          <div>
            <h3 className="font-serif font-bold text-lg text-stone-900 flex items-center gap-2">
              <Gift className="w-4 h-4 text-[#8C2D4A]" />
              Digital Gift Vouchers & Prepaid Float Registry
            </h3>
            <p className="text-xs text-stone-500 mt-0.5">
              Monitor active balances, recipient gift notes, and POS redemption status
            </p>
          </div>

          <div className="flex items-center gap-2">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-white border border-[#E8DFC8] rounded-xl px-3 py-1.5 text-xs text-stone-800 outline-none"
            >
              <option value="all">All Vouchers</option>
              <option value="active">Active Available</option>
              <option value="fully_redeemed">Fully Redeemed</option>
            </select>

            {onOpenIssueModal && (
              <Button
                variant="gold"
                size="sm"
                leftIcon={<Plus className="w-4 h-4" />}
                onClick={onOpenIssueModal}
              >
                Issue Gift Voucher
              </Button>
            )}
          </div>
        </div>

        <div className="space-y-3">
          {filteredVouchers.map((v) => (
            <div
              key={v.id}
              className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E8DFC8] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            >
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-xs text-[#8C2D4A]">{v.voucherCode}</span>
                  <Badge variant={v.balanceINR > 0 ? 'success' : 'stone'} size="xs">
                    {v.balanceINR > 0 ? 'Active Credit' : 'Fully Redeemed'}
                  </Badge>
                </div>
                <p className="text-xs text-stone-700">
                  Recipient: <strong>{v.recipientName}</strong> • Gifted by: <strong>{v.senderName}</strong>
                </p>
                {v.personalMessage && (
                  <p className="text-[11px] text-stone-500 italic">"{v.personalMessage}"</p>
                )}
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <div className="text-right">
                  <strong className="font-serif text-lg font-bold text-stone-900 block">
                    {formatINR(v.balanceINR)}
                  </strong>
                  <span className="text-[10px] text-stone-400">Expires: {formatHumanDate(v.expiryDate)}</span>
                </div>

                {onRedeemModal && v.balanceINR > 0 && (
                  <Button
                    variant="outline"
                    size="xs"
                    onClick={() => onRedeemModal(v)}
                  >
                    Redeem at POS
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
