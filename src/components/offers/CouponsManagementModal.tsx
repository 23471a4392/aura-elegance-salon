import React, { useState } from 'react';
import { PromoCoupon } from '../../types/package';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Button } from '../ui/Button';

export interface CouponsManagementModalProps {
  isOpen: boolean;
  onClose: () => void;
  coupon?: PromoCoupon | null;
  onSave: (coupon: PromoCoupon) => void;
}

export const CouponsManagementModal: React.FC<CouponsManagementModalProps> = ({
  isOpen,
  onClose,
  coupon,
  onSave,
}) => {
  if (!isOpen) return null;

  const isEditing = !!coupon;

  const [code, setCode] = useState(coupon?.code || '');
  const [title, setTitle] = useState(coupon?.title || '');
  const [description, setDescription] = useState(coupon?.description || '');
  const [discountType, setDiscountType] = useState<'percentage' | 'flat_amount'>(coupon?.discountType || 'percentage');
  const [discountValue, setDiscountValue] = useState<number>(coupon?.discountValue || 15);
  const [maxDiscount, setMaxDiscount] = useState<number | undefined>(coupon?.maxDiscountAmountINR || 1000);
  const [minSpend, setMinSpend] = useState<number>(coupon?.minimumOrderSpendINR || 2000);
  const [validFrom, setValidFrom] = useState(coupon?.validFrom || new Date().toISOString().split('T')[0]);
  const [validUntil, setValidUntil] = useState(coupon?.validUntil || '2026-12-31');
  const [usageLimit, setUsageLimit] = useState<number>(coupon?.usageLimitTotal || 500);
  const [isFirstTimeOnly, setIsFirstTimeOnly] = useState(coupon?.isFirstTimeUserOnly || false);
  const [isActive, setIsActive] = useState(coupon?.isActive !== false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const saved: PromoCoupon = {
      id: coupon?.id || `cpn-${Date.now()}`,
      code: code.trim().toUpperCase(),
      title,
      description,
      discountType,
      discountValue: Number(discountValue),
      maxDiscountAmountINR: discountType === 'percentage' && maxDiscount ? Number(maxDiscount) : undefined,
      minimumOrderSpendINR: Number(minSpend),
      validFrom,
      validUntil,
      usageLimitTotal: Number(usageLimit),
      timesUsed: coupon?.timesUsed || 0,
      isFirstTimeUserOnly: isFirstTimeOnly,
      applicableBranches: ['all'],
      applicableCategories: ['all'],
      isActive,
    };

    onSave(saved);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="md"
      title={isEditing ? `Edit Coupon: ${coupon?.code}` : 'Create Promotional Discount Coupon'}
      subtitle="Configure discount rules, spend thresholds, and customer eligibility caps"
    >
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Promo Coupon Code"
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase())}
            isRequired
            placeholder="e.g. FESTIVE20"
          />

          <Select
            label="Discount Method"
            value={discountType}
            onChange={(e) => setDiscountType(e.target.value as any)}
            options={[
              { value: 'percentage', label: 'Percentage (%) Off' },
              { value: 'flat_amount', label: 'Flat Amount (₹ INR) Off' },
            ]}
          />

          <Input
            label={discountType === 'percentage' ? 'Discount Percentage (%)' : 'Flat Discount Amount (₹)'}
            type="number"
            value={discountValue}
            onChange={(e) => setDiscountValue(Number(e.target.value))}
            isRequired
          />

          {discountType === 'percentage' && (
            <Input
              label="Maximum Discount Cap (₹)"
              type="number"
              value={maxDiscount || ''}
              onChange={(e) => setMaxDiscount(Number(e.target.value))}
              placeholder="e.g. 1500"
            />
          )}

          <Input
            label="Minimum Order Spend (₹)"
            type="number"
            value={minSpend}
            onChange={(e) => setMinSpend(Number(e.target.value))}
            isRequired
          />

          <Input
            label="Global Usage Cap (Redemptions)"
            type="number"
            value={usageLimit}
            onChange={(e) => setUsageLimit(Number(e.target.value))}
          />

          <Input
            label="Valid From"
            type="date"
            value={validFrom}
            onChange={(e) => setValidFrom(e.target.value)}
          />

          <Input
            label="Valid Until"
            type="date"
            value={validUntil}
            onChange={(e) => setValidUntil(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
            Campaign Title & Description
          </label>
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            isRequired
            placeholder="Campaign name..."
          />
          <textarea
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Full explanation of promotion..."
            className="w-full text-xs text-stone-900 bg-white border border-[#E8DFC8] rounded-xl p-3 outline-none mt-2"
          />
        </div>

        <div className="flex items-center gap-6 pt-2">
          <label className="flex items-center gap-2 cursor-pointer font-bold text-stone-800">
            <input
              type="checkbox"
              checked={isFirstTimeOnly}
              onChange={(e) => setIsFirstTimeOnly(e.target.checked)}
              className="rounded border-stone-300 text-[#8C2D4A] focus:ring-[#8C2D4A]"
            />
            <span>First-time guests only</span>
          </label>

          <label className="flex items-center gap-2 cursor-pointer font-bold text-stone-800">
            <input
              type="checkbox"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
              className="rounded border-stone-300 text-[#8C2D4A] focus:ring-[#8C2D4A]"
            />
            <span>Active for redemption</span>
          </label>
        </div>

        <div className="pt-4 border-t border-[#F3EDE2] flex items-center justify-end gap-2">
          <Button type="button" variant="outline" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" size="sm">
            Save Promo Coupon
          </Button>
        </div>
      </form>
    </Modal>
  );
};
