import React, { useState, useMemo } from 'react';
import {
  DetailedPOSInvoice,
  DetailedInvoiceLineItem,
  PaymentTenderSplit,
  SplitPaymentMethod,
} from '../../types/billing';
import { ServiceItemDetailed } from '../../types/service';
import { RetailProductDetailed } from '../../data/productsData';
import { CustomerProfileDetailed } from '../../types/customer';
import { PromoCoupon } from '../../types/package';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { Select } from '../ui/Select';
import { Badge } from '../ui/Badge';
import { computeInvoiceGstSummary } from '../../utils/taxCalculator';
import { calculatePointRedemption } from '../../utils/loyaltyCalculator';
import { validateAndApplyCoupon } from '../../utils/pricingEngine';
import { formatINR } from '../../utils/formatters';
import { printInvoiceDocument } from '../../utils/exportUtils';
import {
  Receipt,
  Plus,
  Trash2,
  Tag,
  Sparkles,
  CreditCard,
  Printer,
  CheckCircle2,
  AlertCircle,
  Scissors,
  ShoppingBag,
} from 'lucide-react';

export interface BillingPOSModalProps {
  isOpen: boolean;
  onClose: () => void;
  availableServices: ServiceItemDetailed[];
  availableProducts: RetailProductDetailed[];
  registeredCustomers: CustomerProfileDetailed[];
  availableCoupons: PromoCoupon[];
  branchName?: string;
  cashierName?: string;
  onInvoiceCreated: (invoice: DetailedPOSInvoice) => void;
  prefillCustomerId?: string;
  prefillServiceIds?: string[];
}

export const BillingPOSModal: React.FC<BillingPOSModalProps> = ({
  isOpen,
  onClose,
  availableServices,
  availableProducts,
  registeredCustomers,
  availableCoupons,
  branchName = 'Indiranagar 100ft Flagship',
  cashierName = 'Kavita Mehta',
  onInvoiceCreated,
  prefillCustomerId,
}) => {
  if (!isOpen) return null;

  // Selected customer
  const [selectedCustomerId, setSelectedCustomerId] = useState<string>(prefillCustomerId || '');
  const [walkInName, setWalkInName] = useState('');
  const [walkInPhone, setWalkInPhone] = useState('');

  // Cart line items
  const [lineItems, setLineItems] = useState<DetailedInvoiceLineItem[]>([]);

  // Item selector dropdowns
  const [selectedServiceId, setSelectedServiceId] = useState('');
  const [selectedProductId, setSelectedProductId] = useState('');

  // Discounts
  const [couponCodeInput, setCouponCodeInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<PromoCoupon | null>(null);
  const [couponError, setCouponError] = useState('');
  const [pointsToRedeem, setPointsToRedeem] = useState<number>(0);

  // Split payment tenders
  const [paidMethod, setPaidMethod] = useState<SplitPaymentMethod>('upi');
  const [transactionRef, setTransactionRef] = useState('');

  // Created invoice state
  const [createdInvoice, setCreatedInvoice] = useState<DetailedPOSInvoice | null>(null);

  const matchedCustomer = useMemo(() => {
    return registeredCustomers.find((c) => c.id === selectedCustomerId);
  }, [registeredCustomers, selectedCustomerId]);

  const activeCustomerName = matchedCustomer ? matchedCustomer.name : walkInName || 'Walk-In Guest';
  const activeCustomerPhone = matchedCustomer ? matchedCustomer.phone : walkInPhone || '+91 98000 00000';

  // Add a service item to POS cart
  const handleAddService = () => {
    if (!selectedServiceId) return;
    const srv = availableServices.find((s) => s.id === selectedServiceId);
    if (!srv) return;

    const newItem: DetailedInvoiceLineItem = {
      id: `li-${Date.now()}-${Math.random().toString(36).substring(2, 5)}`,
      type: 'service',
      code: srv.code,
      name: srv.name,
      hsnOrSacCode: srv.sacCode || '999721',
      quantity: 1,
      unitPriceINR: srv.basePriceINR,
      discountPercentage: 0,
      discountAmountINR: 0,
      taxableAmountINR: srv.basePriceINR,
      gstRatePercentage: 18,
      cgstAmountINR: Math.round((srv.basePriceINR * 9) / 100),
      sgstAmountINR: Math.round((srv.basePriceINR * 9) / 100),
      totalLineAmountINR: srv.basePriceINR + Math.round((srv.basePriceINR * 18) / 100),
    };

    setLineItems([...lineItems, newItem]);
    setSelectedServiceId('');
  };

  // Add a product item to POS cart
  const handleAddProduct = () => {
    if (!selectedProductId) return;
    const prod = availableProducts.find((p) => p.id === selectedProductId);
    if (!prod) return;

    const newItem: DetailedInvoiceLineItem = {
      id: `li-${Date.now()}-${Math.random().toString(36).substring(2, 5)}`,
      type: 'product',
      code: prod.sku,
      name: prod.name,
      hsnOrSacCode: prod.hsnCode || '3304',
      quantity: 1,
      unitPriceINR: prod.price,
      discountPercentage: 0,
      discountAmountINR: 0,
      taxableAmountINR: prod.price,
      gstRatePercentage: 18,
      cgstAmountINR: Math.round((prod.price * 9) / 100),
      sgstAmountINR: Math.round((prod.price * 9) / 100),
      totalLineAmountINR: prod.price + Math.round((prod.price * 18) / 100),
    };

    setLineItems([...lineItems, newItem]);
    setSelectedProductId('');
  };

  const handleRemoveItem = (id: string) => {
    setLineItems(lineItems.filter((item) => item.id !== id));
  };

  // Calculations
  const subtotalGrossINR = useMemo(() => {
    return lineItems.reduce((sum, item) => sum + item.unitPriceINR * item.quantity, 0);
  }, [lineItems]);

  // Membership discount (e.g. 15% for Gold)
  const membershipDiscountINR = useMemo(() => {
    if (!matchedCustomer?.membership?.isActive) return 0;
    const discPct = matchedCustomer.membership.tier === 'Diamond Imperial' ? 25 : matchedCustomer.membership.tier === 'Platinum Prestige' ? 20 : matchedCustomer.membership.tier === 'Gold Glamour' ? 15 : matchedCustomer.membership.tier === 'Silver Sparkle' ? 10 : 0;
    return Math.round((subtotalGrossINR * discPct) / 100);
  }, [matchedCustomer, subtotalGrossINR]);

  // Coupon discount
  const couponDiscountINR = useMemo(() => {
    if (!appliedCoupon) return 0;
    const spendAfterMembership = subtotalGrossINR - membershipDiscountINR;
    const result = validateAndApplyCoupon(appliedCoupon, spendAfterMembership);
    return result.isValid ? result.discountCalculatedINR : 0;
  }, [appliedCoupon, subtotalGrossINR, membershipDiscountINR]);

  // Loyalty points discount
  const loyaltyRedemptionResult = useMemo(() => {
    const currentSub = subtotalGrossINR - membershipDiscountINR - couponDiscountINR;
    const walletBalance = matchedCustomer?.loyaltyWallet?.totalPoints || 0;
    return calculatePointRedemption(pointsToRedeem, currentSub, walletBalance);
  }, [pointsToRedeem, subtotalGrossINR, membershipDiscountINR, couponDiscountINR, matchedCustomer]);

  const pointsDiscountINR = loyaltyRedemptionResult.rupeeDiscountINR;

  const totalTaxableAmountINR = Math.max(
    0,
    subtotalGrossINR - membershipDiscountINR - couponDiscountINR - pointsDiscountINR
  );

  const gstSummary = useMemo(() => {
    // Distribute taxable value proportionally across items
    const ratio = subtotalGrossINR > 0 ? totalTaxableAmountINR / subtotalGrossINR : 1;
    const adjustedItems = lineItems.map((item) => ({
      ...item,
      taxableAmountINR: Math.round(item.unitPriceINR * item.quantity * ratio),
    }));
    return computeInvoiceGstSummary(adjustedItems);
  }, [lineItems, subtotalGrossINR, totalTaxableAmountINR]);

  const grandTotalINR = totalTaxableAmountINR + gstSummary.combinedTotalGstINR;

  // Apply coupon handler
  const handleApplyCoupon = () => {
    setCouponError('');
    if (!couponCodeInput.trim()) return;

    const matched = availableCoupons.find(
      (c) => c.code.toUpperCase() === couponCodeInput.trim().toUpperCase()
    );

    if (!matched) {
      setCouponError('Invalid coupon code.');
      return;
    }

    const currentSub = subtotalGrossINR - membershipDiscountINR;
    const valResult = validateAndApplyCoupon(matched, currentSub);
    if (!valResult.isValid) {
      setCouponError(valResult.rejectionReason || 'Coupon cannot be applied.');
      return;
    }

    setAppliedCoupon(matched);
  };

  const handleCheckoutAndGenerateInvoice = () => {
    if (lineItems.length === 0) return;

    const invoiceNumber = `INV-AE-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    const tenderSplit: PaymentTenderSplit[] = [
      {
        method: paidMethod,
        amountINR: grandTotalINR,
        transactionReference: transactionRef || undefined,
        timestamp: new Date().toLocaleTimeString(),
      },
    ];

    if (pointsDiscountINR > 0) {
      tenderSplit.push({
        method: 'loyalty_points',
        amountINR: pointsDiscountINR,
        pointsRedeemed: loyaltyRedemptionResult.pointsApproved,
        timestamp: new Date().toLocaleTimeString(),
      });
    }

    const finalInvoice: DetailedPOSInvoice = {
      id: `inv-${Date.now()}`,
      invoiceNumber,
      branchId: 'branch-blr-indiranagar',
      branchName,
      branchAddress: 'Plot 412, 100ft Road, HAL 2nd Stage, Indiranagar, Bengaluru',
      branchGstin: '29AABCU9603R1ZM',
      customerId: selectedCustomerId || 'cust-walkin',
      customerName: activeCustomerName,
      customerPhone: activeCustomerPhone,
      cashierStaffId: 'u-cashier-01',
      cashierStaffName: cashierName,
      lineItems,
      subtotalGrossINR,
      itemLevelDiscountsINR: 0,
      couponCodeApplied: appliedCoupon?.code,
      couponDiscountINR,
      membershipDiscountINR,
      loyaltyPointsRedeemed: loyaltyRedemptionResult.pointsApproved,
      loyaltyPointsDiscountINR: pointsDiscountINR,
      totalTaxableAmountINR,
      cgstTotalINR: gstSummary.totalCgstINR,
      sgstTotalINR: gstSummary.totalSgstINR,
      totalGstAmountINR: gstSummary.combinedTotalGstINR,
      staffTipAmountINR: 0,
      roundOffINR: 0,
      grandTotalINR,
      status: 'paid',
      paymentSplits: tenderSplit,
      amountPaidINR: grandTotalINR,
      balanceDueINR: 0,
      createdAt: new Date().toISOString().split('T')[0],
      paidAt: new Date().toLocaleTimeString(),
      qrCodeVerificationPayload: `AURA-GST-VERIFIED:${invoiceNumber}:${grandTotalINR}:29AABCU9603R1ZM`,
    };

    setCreatedInvoice(finalInvoice);
    onInvoiceCreated(finalInvoice);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="2xl"
      title={
        <div className="flex items-center gap-2">
          <Receipt className="w-5 h-5 text-[#8C2D4A]" />
          <span>Point-of-Sale (POS) Billing Terminal</span>
        </div>
      }
      subtitle={`Cashier: ${cashierName} • Branch: ${branchName} • SAC: 999721 (18% GST)`}
    >
      {createdInvoice ? (
        // Invoice Success View with instant print
        <div className="text-center py-8 space-y-5 animate-fadeIn">
          <div className="w-16 h-16 rounded-full bg-emerald-50 border-2 border-emerald-300 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div className="space-y-1">
            <h3 className="font-serif font-bold text-2xl text-stone-900">
              Tax Invoice Generated & Paid!
            </h3>
            <p className="text-xs text-stone-500 font-mono">
              Invoice #{createdInvoice.invoiceNumber} • Paid: {formatINR(createdInvoice.grandTotalINR)}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E8DFC8] max-w-sm mx-auto text-xs text-left space-y-1.5">
            <div className="flex justify-between text-stone-600">
              <span>Billed Guest:</span>
              <strong className="text-stone-900">{createdInvoice.customerName}</strong>
            </div>
            <div className="flex justify-between text-stone-600">
              <span>Payment Tender:</span>
              <strong className="text-stone-900 uppercase">{createdInvoice.paymentSplits?.[0]?.method}</strong>
            </div>
            <div className="flex justify-between text-stone-600">
              <span>GST Breakdown (18%):</span>
              <span>CGST: {formatINR(createdInvoice.cgstTotalINR)} | SGST: {formatINR(createdInvoice.sgstTotalINR)}</span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 pt-4">
            <Button
              variant="gold"
              size="md"
              leftIcon={<Printer className="w-4 h-4" />}
              onClick={() => printInvoiceDocument(createdInvoice)}
            >
              Print Tax Invoice
            </Button>
            <Button variant="outline" size="md" onClick={onClose}>
              Done / Close POS
            </Button>
          </div>
        </div>
      ) : (
        // Main POS Cashier Terminal
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-xs">
          {/* Left Column: Guest selector & Add Treatments/Products (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            {/* Guest Selection */}
            <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-3">
              <span className="text-[10px] uppercase font-bold text-stone-400 block">
                Guest Identification
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Select
                  label="Registered Member"
                  value={selectedCustomerId}
                  onChange={(e) => setSelectedCustomerId(e.target.value)}
                  options={[
                    { value: '', label: 'Select Registered Client (or Walk-In)' },
                    ...registeredCustomers.map((c) => ({
                      value: c.id,
                      label: `${c.name} (${c.membership?.tier || 'Standard'})`,
                    })),
                  ]}
                />

                {!selectedCustomerId && (
                  <Input
                    label="Walk-In Guest Name"
                    value={walkInName}
                    onChange={(e) => setWalkInName(e.target.value)}
                    placeholder="Guest Name..."
                  />
                )}
              </div>

              {matchedCustomer && (
                <div className="p-2.5 rounded-xl bg-white border border-[#E8DFC8] flex items-center justify-between text-[11px]">
                  <div>
                    <Badge variant="gold" size="xs">{matchedCustomer.membership?.tier}</Badge>
                    <span className="text-stone-500 ml-2 font-mono">{matchedCustomer.phone}</span>
                  </div>
                  <span className="font-bold text-[#8C2D4A]">
                    Rewards Wallet: {matchedCustomer.loyaltyWallet?.totalPoints || 0} pts
                  </span>
                </div>
              )}
            </div>

            {/* Add Service Picker */}
            <div className="p-4 rounded-2xl bg-white border border-[#E8DFC8] space-y-3">
              <span className="text-[10px] uppercase font-bold text-stone-400 block flex items-center gap-1.5">
                <Scissors className="w-3.5 h-3.5 text-[#8C2D4A]" />
                Add Salon Treatment
              </span>

              <div className="flex gap-2">
                <select
                  value={selectedServiceId}
                  onChange={(e) => setSelectedServiceId(e.target.value)}
                  className="flex-1 bg-white border border-[#E8DFC8] rounded-xl px-3 py-2 text-xs outline-none"
                >
                  <option value="">Choose a treatment to bill...</option>
                  {availableServices.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} - {formatINR(s.basePriceINR)} ({s.baseDurationMinutes}m)
                    </option>
                  ))}
                </select>
                <Button variant="primary" size="sm" onClick={handleAddService} disabled={!selectedServiceId}>
                  Add
                </Button>
              </div>
            </div>

            {/* Add Retail Product Picker */}
            <div className="p-4 rounded-2xl bg-white border border-[#E8DFC8] space-y-3">
              <span className="text-[10px] uppercase font-bold text-stone-400 block flex items-center gap-1.5">
                <ShoppingBag className="w-3.5 h-3.5 text-[#D4AF37]" />
                Add Retail Cosmetic Product
              </span>

              <div className="flex gap-2">
                <select
                  value={selectedProductId}
                  onChange={(e) => setSelectedProductId(e.target.value)}
                  className="flex-1 bg-white border border-[#E8DFC8] rounded-xl px-3 py-2 text-xs outline-none"
                >
                  <option value="">Choose a cosmetic product from boutique...</option>
                  {availableProducts.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.brand}) - {formatINR(p.price)}
                    </option>
                  ))}
                </select>
                <Button variant="gold" size="sm" onClick={handleAddProduct} disabled={!selectedProductId}>
                  Add
                </Button>
              </div>
            </div>

            {/* Billed Items List */}
            <div className="space-y-2">
              <span className="text-[10px] uppercase font-bold text-stone-400 block">
                Billed Items ({lineItems.length})
              </span>

              {lineItems.length === 0 ? (
                <div className="p-8 text-center bg-stone-50 rounded-2xl border border-dashed border-stone-200 text-stone-400">
                  Select treatments or products above to begin cashiering.
                </div>
              ) : (
                <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
                  {lineItems.map((item) => (
                    <div
                      key={item.id}
                      className="p-3 rounded-xl bg-white border border-[#E8DFC8] flex items-center justify-between"
                    >
                      <div className="min-w-0 flex-1">
                        <strong className="text-stone-900 block truncate">{item.name}</strong>
                        <span className="text-[10px] text-stone-400 font-mono">
                          {item.hsnOrSacCode} • Qty: {item.quantity}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-bold text-stone-900">{formatINR(item.unitPriceINR * item.quantity)}</span>
                        <button
                          onClick={() => handleRemoveItem(item.id)}
                          className="text-stone-400 hover:text-rose-600 p-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Calculations, Discounts, Tax & Tender (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            {/* Promo Coupon Card */}
            <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-2">
              <span className="text-[10px] uppercase font-bold text-stone-400 block">
                Apply Promo Voucher
              </span>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Coupon code (e.g. AURA10)"
                  value={couponCodeInput}
                  onChange={(e) => setCouponCodeInput(e.target.value.toUpperCase())}
                  className="flex-1 bg-white border border-[#E8DFC8] rounded-xl px-3 py-1.5 text-xs uppercase outline-none font-mono"
                />
                <Button variant="outline" size="xs" onClick={handleApplyCoupon}>
                  Apply
                </Button>
              </div>
              {appliedCoupon && (
                <div className="p-2 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-800 text-[11px] flex justify-between">
                  <span>Coupon <strong>{appliedCoupon.code}</strong> Applied!</span>
                  <span>-{formatINR(couponDiscountINR)}</span>
                </div>
              )}
              {couponError && <p className="text-rose-600 text-[10px] font-medium">{couponError}</p>}
            </div>

            {/* Loyalty Points Redemption */}
            {matchedCustomer && matchedCustomer.loyaltyWallet?.totalPoints > 0 && (
              <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200/80 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] uppercase font-bold text-amber-800">
                    Redeem Reward Points
                  </span>
                  <span className="text-[10px] text-amber-900 font-bold">
                    Bal: {matchedCustomer.loyaltyWallet.totalPoints} pts
                  </span>
                </div>
                <div className="flex gap-2">
                  <input
                    type="number"
                    max={matchedCustomer.loyaltyWallet.totalPoints}
                    value={pointsToRedeem || ''}
                    onChange={(e) => setPointsToRedeem(Math.max(0, Number(e.target.value)))}
                    placeholder="Points to redeem..."
                    className="flex-1 bg-white border border-amber-300 rounded-xl px-3 py-1.5 text-xs outline-none"
                  />
                  <Button
                    variant="gold"
                    size="xs"
                    onClick={() => setPointsToRedeem(matchedCustomer.loyaltyWallet.totalPoints)}
                  >
                    Max
                  </Button>
                </div>
                {pointsDiscountINR > 0 && (
                  <div className="text-[10px] text-emerald-700 font-bold">
                    Points Credit: -{formatINR(pointsDiscountINR)}
                  </div>
                )}
              </div>
            )}

            {/* Ledger Totals Box */}
            <div className="p-4 rounded-2xl bg-white border border-[#E8DFC8] space-y-2 text-xs">
              <div className="flex justify-between text-stone-600">
                <span>Subtotal Gross:</span>
                <span>{formatINR(subtotalGrossINR)}</span>
              </div>

              {membershipDiscountINR > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Membership Privilege ({matchedCustomer?.membership?.tier}):</span>
                  <span>-{formatINR(membershipDiscountINR)}</span>
                </div>
              )}

              {couponDiscountINR > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Coupon Discount:</span>
                  <span>-{formatINR(couponDiscountINR)}</span>
                </div>
              )}

              {pointsDiscountINR > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Loyalty Points Discount:</span>
                  <span>-{formatINR(pointsDiscountINR)}</span>
                </div>
              )}

              <div className="flex justify-between text-stone-600 pt-1 border-t border-stone-100">
                <span>Taxable Value:</span>
                <span>{formatINR(totalTaxableAmountINR)}</span>
              </div>

              <div className="flex justify-between text-stone-500 text-[11px]">
                <span>Central GST (CGST 9%):</span>
                <span>{formatINR(gstSummary.totalCgstINR)}</span>
              </div>

              <div className="flex justify-between text-stone-500 text-[11px]">
                <span>Karnataka State GST (SGST 9%):</span>
                <span>{formatINR(gstSummary.totalSgstINR)}</span>
              </div>

              <div className="flex justify-between text-base font-bold text-stone-900 pt-2 border-t border-stone-200">
                <span>Grand Total:</span>
                <span className="text-[#8C2D4A] font-serif text-lg">{formatINR(grandTotalINR)}</span>
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="space-y-2">
              <span className="text-[10px] uppercase font-bold text-stone-400 block">
                Payment Tender
              </span>
              <div className="grid grid-cols-3 gap-2">
                {(['upi', 'card', 'cash'] as const).map((method) => (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setPaidMethod(method)}
                    className={`py-2 text-center text-xs font-bold uppercase rounded-xl border transition-all cursor-pointer ${
                      paidMethod === method
                        ? 'bg-[#8C2D4A] text-white border-[#8C2D4A] shadow-xs'
                        : 'bg-white text-stone-700 border-[#E8DFC8] hover:bg-stone-50'
                    }`}
                  >
                    {method}
                  </button>
                ))}
              </div>

              {paidMethod !== 'cash' && (
                <input
                  type="text"
                  placeholder="Transaction UTR / Card Auth Code..."
                  value={transactionRef}
                  onChange={(e) => setTransactionRef(e.target.value)}
                  className="w-full bg-white border border-[#E8DFC8] rounded-xl px-3 py-2 text-xs outline-none"
                />
              )}
            </div>

            {/* Complete Transaction Button */}
            <Button
              variant="gold"
              size="md"
              fullWidth
              disabled={lineItems.length === 0}
              onClick={handleCheckoutAndGenerateInvoice}
            >
              Collect {formatINR(grandTotalINR)} & Generate Invoice
            </Button>
          </div>
        </div>
      )}
    </Modal>
  );
};
