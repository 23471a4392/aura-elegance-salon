import React, { useState } from 'react';
import { CustomerProfileDetailed } from '../../types/customer';
import { formatINR, formatHumanDate } from '../../utils/formatters';
import { Sparkles, Gift, Share2, Copy, Check, ArrowRight, Trophy } from 'lucide-react';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';

export interface CustomerLoyaltyWalletProps {
  customer: CustomerProfileDetailed;
  onExplorePlansClick?: () => void;
  onRedeemGiftCardClick?: () => void;
}

export const CustomerLoyaltyWallet: React.FC<CustomerLoyaltyWalletProps> = ({
  customer,
  onExplorePlansClick,
  onRedeemGiftCardClick,
}) => {
  const [copiedReferral, setCopiedReferral] = useState(false);
  const referralCode = `AURA-REF-${customer.name.slice(0, 3).toUpperCase()}-880`;

  const handleCopyReferral = () => {
    navigator.clipboard.writeText(`Experience luxury self-care at Aura Elegance! Use my invitation code ${referralCode} to get ₹1,000 privilege credit on your first visit: https://auraelegance.com`);
    setCopiedReferral(true);
    setTimeout(() => setCopiedReferral(false), 2500);
  };

  const wallet = customer.loyaltyWallet;

  return (
    <div className="space-y-6 text-xs">
      {/* Hero Points Card */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-amber-50 via-[#FAF7F2] to-amber-100/60 border border-[#D4AF37]/50 shadow-sm relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-[#D4AF37]/20 text-[#8C2D4A] border border-[#D4AF37]/30">
            Aura Privilege Wallet
          </span>
          <h3 className="font-serif text-3xl font-bold text-stone-900">
            {wallet?.totalPoints || 0}{' '}
            <span className="text-sm font-sans font-normal text-stone-600">
              Reward Points (Worth {formatINR(wallet?.pointsValueInINR || 0)})
            </span>
          </h3>
          <p className="text-stone-600 leading-relaxed text-xs max-w-md">
            Earn <strong>{customer.membership?.pointsMultiplier || 1.0}x Points</strong> on every salon ritual and retail purchase. Redeem directly as cash discount at checkout!
          </p>
        </div>

        <div className="flex items-center gap-3">
          {onExplorePlansClick && (
            <Button variant="gold" size="sm" onClick={onExplorePlansClick}>
              Explore VIP Tiers
            </Button>
          )}
        </div>
      </div>

      {/* Referral Program Card */}
      <div className="p-5 rounded-2xl bg-white border border-[#E8DFC8] space-y-3 shadow-xs">
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <h4 className="font-serif font-bold text-base text-stone-900 flex items-center gap-2">
              <Share2 className="w-4 h-4 text-[#8C2D4A]" />
              VIP Client Referral Privilege
            </h4>
            <p className="text-stone-500 text-xs">
              Invite your friends to Aura Elegance. They get ₹1,000 credit on their first visit, and you earn 500 Reward Points (₹500 value)!
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 max-w-md">
          <div className="flex-1 p-2.5 bg-[#FAF7F2] border border-[#E8DFC8] rounded-xl font-mono font-bold text-xs text-stone-800 truncate">
            {referralCode}
          </div>
          <Button
            variant="outline"
            size="sm"
            leftIcon={copiedReferral ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            onClick={handleCopyReferral}
          >
            {copiedReferral ? 'Copied Invitation' : 'Copy Invitation Link'}
          </Button>
        </div>
      </div>

      {/* Digital Gift Cards Wallet */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="font-serif font-bold text-base text-stone-900 flex items-center gap-2">
            <Gift className="w-4 h-4 text-[#8C2D4A]" />
            Your Digital Gift Vouchers ({customer.activeGiftVouchers?.length || 0})
          </h4>
          {onRedeemGiftCardClick && (
            <button
              onClick={onRedeemGiftCardClick}
              className="text-xs text-[#8C2D4A] hover:underline font-bold"
            >
              + Purchase Gift Voucher
            </button>
          )}
        </div>

        {customer.activeGiftVouchers?.length === 0 ? (
          <div className="p-8 text-center bg-white rounded-2xl border border-dashed border-[#E8DFC8] text-stone-400">
            No active gift vouchers on file.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {customer.activeGiftVouchers?.map((gv) => (
              <div
                key={gv.id}
                className="p-5 rounded-2xl bg-gradient-to-r from-purple-50 via-white to-pink-50 border border-purple-200 shadow-xs flex items-center justify-between"
              >
                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-bold text-purple-700">Digital Voucher</span>
                  <div className="font-mono font-bold text-base text-purple-950">{gv.voucherCode}</div>
                  <p className="text-[11px] text-stone-500">From: {gv.purchasedByCustomerName}</p>
                </div>

                <div className="text-right">
                  <strong className="font-serif text-xl font-bold text-purple-900 block">
                    {formatINR(gv.remainingBalance)}
                  </strong>
                  <span className="text-[10px] text-stone-400">Expires: {formatHumanDate(gv.expiryDate)}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Points History Ledger */}
      {wallet?.ledger && wallet.ledger.length > 0 && (
        <div className="space-y-3 bg-white rounded-2xl border border-[#E8DFC8] p-5 shadow-xs">
          <h4 className="font-serif font-bold text-base text-stone-900">
            Points Transaction History Ledger
          </h4>

          <div className="space-y-2">
            {wallet.ledger.map((item) => (
              <div
                key={item.id}
                className="p-3 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] flex items-center justify-between"
              >
                <div>
                  <strong className="text-stone-900 block text-xs">{item.description}</strong>
                  <span className="text-[10px] text-stone-400">
                    {formatHumanDate(item.date)} • Ref: {item.referenceId || 'N/A'}
                  </span>
                </div>

                <div className="text-right font-bold text-xs">
                  <span className={item.type === 'earned' || item.type === 'bonus' ? 'text-emerald-700' : 'text-rose-600'}>
                    {item.type === 'earned' || item.type === 'bonus' ? '+' : '-'}{item.points} pts
                  </span>
                  <span className="block text-[10px] text-stone-400 font-normal">
                    Balance: {item.balanceAfter}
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
