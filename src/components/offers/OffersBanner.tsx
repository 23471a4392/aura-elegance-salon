import React, { useState } from 'react';
import { PromoCoupon } from '../../types/package';
import { PROMOTIONAL_COUPONS_DATA } from '../../data/couponsData';
import { formatINR, formatHumanDate } from '../../utils/formatters';
import { Sparkles, Copy, Check, Tag, ArrowRight } from 'lucide-react';
import { Badge } from '../ui/Badge';

export interface OffersBannerProps {
  coupons?: PromoCoupon[];
  onApplyCoupon?: (coupon: PromoCoupon) => void;
}

export const OffersBanner: React.FC<OffersBannerProps> = ({
  coupons = PROMOTIONAL_COUPONS_DATA,
  onApplyCoupon,
}) => {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2500);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h4 className="font-serif font-bold text-base text-stone-900 flex items-center gap-2">
          <Tag className="w-4 h-4 text-[#8C2D4A]" />
          Exclusive Salon Privileges & Promotional Vouchers
        </h4>
        <span className="text-xs text-stone-500">
          {coupons.filter((c) => c.isActive).length} Active Campaigns
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {coupons.map((coupon) => {
          const isCopied = copiedCode === coupon.code;

          return (
            <div
              key={coupon.id}
              className="p-4 rounded-2xl bg-white border border-[#E8DFC8] hover:border-[#8C2D4A]/50 shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-3"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono font-extrabold text-xs text-[#8C2D4A] px-2 py-0.5 rounded-md bg-[#FAF7F2] border border-[#E8DFC8]">
                      {coupon.code}
                    </span>
                    <button
                      onClick={() => handleCopy(coupon.code)}
                      className="text-stone-400 hover:text-stone-700 p-1 rounded-md hover:bg-stone-100 transition-colors"
                      title="Copy Coupon Code"
                    >
                      {isCopied ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>

                  <Badge variant="success" size="xs">
                    {coupon.discountType === 'percentage'
                      ? `${coupon.discountValue}% OFF`
                      : `₹${coupon.discountValue} OFF`}
                  </Badge>
                </div>

                <h5 className="font-bold text-xs text-stone-900 leading-snug">
                  {coupon.title}
                </h5>
                <p className="text-[11px] text-stone-500 leading-relaxed">
                  {coupon.description}
                </p>
              </div>

              <div className="pt-2 border-t border-[#F3EDE2] flex items-center justify-between text-[10px] text-stone-400">
                <span>Min spend: <strong>{formatINR(coupon.minimumOrderSpendINR)}</strong></span>
                <span>Valid till: {formatHumanDate(coupon.validUntil)}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
