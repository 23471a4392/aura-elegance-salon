import React, { useState, useMemo } from 'react';
import { ServiceItemDetailed } from '../../types/service';
import { SalonBranchDetailed } from '../../types/branch';
import { StaffMemberDetailed } from '../../types/staff';
import { CustomerProfileDetailed } from '../../types/customer';
import { AppointmentDetailed } from '../../types/appointment';
import { PromoCoupon } from '../../types/package';
import { LeaveRequest } from '../../types';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import {
  evaluateSpecialistSlotsAvailability,
  findAvailableChairsOrSuites,
} from '../../utils/schedulingEngine';
import { validateAndApplyCoupon } from '../../utils/pricingEngine';
import { calculatePointRedemption } from '../../utils/loyaltyCalculator';
import { formatINR, formatDurationMinutes, formatHumanDate } from '../../utils/formatters';
import {
  Calendar,
  Clock,
  User,
  Scissors,
  MapPin,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  ChevronRight,
  ChevronLeft,
  Tag,
  ShieldCheck,
} from 'lucide-react';

export interface BookingWizardProps {
  isOpen: boolean;
  onClose: () => void;
  branches: SalonBranchDetailed[];
  services: ServiceItemDetailed[];
  specialists: StaffMemberDetailed[];
  registeredCustomers: CustomerProfileDetailed[];
  availableCoupons: PromoCoupon[];
  existingAppointments: AppointmentDetailed[];
  approvedLeaves: LeaveRequest[];
  onBookingConfirmed: (newAppointment: AppointmentDetailed) => void;
  initialServiceId?: string;
  initialSpecialistId?: string;
  initialBranchId?: string;
  initialDate?: string;
  initialCustomerId?: string;
}

export const BookingWizard: React.FC<BookingWizardProps> = ({
  isOpen,
  onClose,
  branches,
  services,
  specialists,
  registeredCustomers,
  availableCoupons,
  existingAppointments,
  approvedLeaves,
  onBookingConfirmed,
  initialServiceId,
  initialSpecialistId,
  initialBranchId,
  initialDate,
  initialCustomerId,
}) => {
  if (!isOpen) return null;

  // Wizard Step (1: Location, 2: Services, 3: Specialist & Time, 4: Client Info, 5: Review & Confirm)
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);

  // Form selections
  const [selectedBranchId, setSelectedBranchId] = useState<string>(
    initialBranchId || branches[0]?.id || ''
  );
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>(
    initialServiceId ? [initialServiceId] : []
  );
  const [selectedSpecialistId, setSelectedSpecialistId] = useState<string>(
    initialSpecialistId || ''
  );
  const [selectedDate, setSelectedDate] = useState<string>(
    initialDate || new Date().toISOString().split('T')[0]
  );
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('');

  // Customer Details
  const [customerId, setCustomerId] = useState<string>(initialCustomerId || '');
  const [customerName, setCustomerName] = useState<string>('');
  const [customerPhone, setCustomerPhone] = useState<string>('');
  const [customerEmail, setCustomerEmail] = useState<string>('');
  const [specialNotes, setSpecialNotes] = useState<string>('');

  // Discount options
  const [couponInput, setCouponInput] = useState<string>('');
  const [appliedCoupon, setAppliedCoupon] = useState<PromoCoupon | null>(null);
  const [couponError, setCouponError] = useState<string>('');
  const [redeemPoints, setRedeemPoints] = useState<number>(0);

  // Selected Branch object
  const activeBranch = useMemo(() => {
    return branches.find((b) => b.id === selectedBranchId) || branches[0];
  }, [branches, selectedBranchId]);

  // Selected Services objects
  const selectedServices = useMemo(() => {
    return services.filter((s) => selectedServiceIds.includes(s.id));
  }, [services, selectedServiceIds]);

  const totalDurationMinutes = useMemo(() => {
    return selectedServices.reduce((sum, s) => sum + s.baseDurationMinutes, 0);
  }, [selectedServices]);

  const grossServicesPrice = useMemo(() => {
    return selectedServices.reduce((sum, s) => sum + s.basePriceINR, 0);
  }, [selectedServices]);

  // Selected Specialist object
  const activeSpecialist = useMemo(() => {
    return (
      specialists.find((s) => s.id === selectedSpecialistId) ||
      specialists.filter((s) => s.role === 'beautician')[0]
    );
  }, [specialists, selectedSpecialistId]);

  // Registered Customer object if selected
  const activeCustomer = useMemo(() => {
    return registeredCustomers.find((c) => c.id === customerId);
  }, [registeredCustomers, customerId]);

  // Available Time Slots for selected Specialist on selectedDate
  const availableSlots = useMemo(() => {
    if (!activeSpecialist || !selectedDate || totalDurationMinutes === 0) return [];
    return evaluateSpecialistSlotsAvailability(
      activeSpecialist,
      selectedDate,
      totalDurationMinutes,
      existingAppointments,
      approvedLeaves
    );
  }, [activeSpecialist, selectedDate, totalDurationMinutes, existingAppointments, approvedLeaves]);

  // Discounts & Calculations
  const membershipDiscountINR = useMemo(() => {
    if (!activeCustomer?.membership?.isActive) return 0;
    const tier = activeCustomer.membership.tier;
    const discPct = tier === 'Diamond Imperial' ? 25 : tier === 'Platinum Prestige' ? 20 : tier === 'Gold Glamour' ? 15 : tier === 'Silver Sparkle' ? 10 : 0;
    return Math.round((grossServicesPrice * discPct) / 100);
  }, [activeCustomer, grossServicesPrice]);

  const couponDiscountINR = useMemo(() => {
    if (!appliedCoupon) return 0;
    const spendAfterMembership = grossServicesPrice - membershipDiscountINR;
    const res = validateAndApplyCoupon(appliedCoupon, spendAfterMembership);
    return res.isValid ? res.discountCalculatedINR : 0;
  }, [appliedCoupon, grossServicesPrice, membershipDiscountINR]);

  const loyaltyRedemption = useMemo(() => {
    const currentSub = grossServicesPrice - membershipDiscountINR - couponDiscountINR;
    const walletBalance = activeCustomer?.loyaltyWallet?.totalPoints || 0;
    return calculatePointRedemption(redeemPoints, currentSub, walletBalance);
  }, [redeemPoints, grossServicesPrice, membershipDiscountINR, couponDiscountINR, activeCustomer]);

  const taxableAmount = Math.max(
    0,
    grossServicesPrice - membershipDiscountINR - couponDiscountINR - loyaltyRedemption.rupeeDiscountINR
  );
  const gstAmount = Math.round((taxableAmount * 18) / 100);
  const estimatedTotal = taxableAmount + gstAmount;

  // Toggle service selection
  const handleToggleService = (srvId: string) => {
    if (selectedServiceIds.includes(srvId)) {
      setSelectedServiceIds(selectedServiceIds.filter((id) => id !== srvId));
    } else {
      setSelectedServiceIds([...selectedServiceIds, srvId]);
    }
  };

  // Apply Coupon
  const handleApplyCoupon = () => {
    setCouponError('');
    if (!couponInput.trim()) return;

    const matched = availableCoupons.find(
      (c) => c.code.toUpperCase() === couponInput.trim().toUpperCase()
    );
    if (!matched) {
      setCouponError('Invalid promo coupon code.');
      return;
    }

    const currentSub = grossServicesPrice - membershipDiscountINR;
    const val = validateAndApplyCoupon(matched, currentSub);
    if (!val.isValid) {
      setCouponError(val.rejectionReason || 'Coupon cannot be applied to this cart.');
      return;
    }

    setAppliedCoupon(matched);
  };

  // Final confirmation
  const handleConfirmBooking = () => {
    if (!selectedTimeSlot || selectedServices.length === 0) return;

    // Calculate end time
    const [h, m] = selectedTimeSlot.split(':').map(Number);
    const endTotalMin = h * 60 + m + totalDurationMinutes;
    const endH = Math.floor(endTotalMin / 60);
    const endM = endTotalMin % 60;
    const overallEndTime = `${String(endH).padStart(2, '0')}:${String(endM).padStart(2, '0')}`;

    const newApt: AppointmentDetailed = {
      id: `apt-${Date.now()}`,
      bookingReferenceNumber: `AURA-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      branchId: activeBranch.id,
      branchName: activeBranch.name,
      branchAddress: activeBranch.address,
      appointmentDate: selectedDate,
      overallStartTime: selectedTimeSlot,
      overallEndTime,
      totalDurationMinutes,
      customerId: customerId || 'cust-direct',
      customerName: activeCustomer ? activeCustomer.name : customerName || 'Valued Guest',
      customerPhone: activeCustomer ? activeCustomer.phone : customerPhone || '+91 98000 00000',
      customerEmail: activeCustomer ? activeCustomer.email : customerEmail || 'guest@example.com',
      customerMembershipTier: activeCustomer?.membership?.tier,
      primarySpecialistId: activeSpecialist.id,
      primarySpecialistName: activeSpecialist.name,
      serviceItems: selectedServices.map((s) => ({
        serviceId: s.id,
        serviceName: s.name,
        category: s.category,
        durationMinutes: s.baseDurationMinutes,
        price: s.basePriceINR,
        assignedSpecialistId: activeSpecialist.id,
        assignedSpecialistName: activeSpecialist.name,
        status: 'scheduled',
      })),
      totalServicePrice: grossServicesPrice,
      estimatedTaxAmount: gstAmount,
      finalEstimatedTotal: estimatedTotal,
      status: 'confirmed',
      bookingSource: 'online_web',
      clientConsultationNotes: specialNotes,
      reschedulingHistory: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    onBookingConfirmed(newApt);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="xl"
      title={
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-[#8C2D4A]" />
          <span>Bespoke Appointment Booking Wizard</span>
        </div>
      }
      subtitle={`Step ${step} of 5: ${
        step === 1
          ? 'Select Sanctuary Branch'
          : step === 2
          ? 'Select Treatment Services'
          : step === 3
          ? 'Choose Specialist & Time Slot'
          : step === 4
          ? 'Guest & Diagnostics Profile'
          : 'Review Pricing & Confirm Booking'
      }`}
    >
      <div className="space-y-6 text-xs">
        {/* Progress Step Indicator */}
        <div className="flex items-center justify-between border-b border-[#F3EDE2] pb-3 text-stone-400">
          {[
            { num: 1, label: 'Branch' },
            { num: 2, label: 'Services' },
            { num: 3, label: 'Specialist & Time' },
            { num: 4, label: 'Guest Details' },
            { num: 5, label: 'Confirmation' },
          ].map((s) => (
            <div
              key={s.num}
              className={`flex items-center gap-1.5 font-bold uppercase tracking-wider text-[10px] ${
                step === s.num
                  ? 'text-[#8C2D4A]'
                  : step > s.num
                  ? 'text-emerald-700'
                  : 'text-stone-400'
              }`}
            >
              <span
                className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${
                  step === s.num
                    ? 'bg-[#8C2D4A] text-white'
                    : step > s.num
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-stone-100 text-stone-500'
                }`}
              >
                {step > s.num ? '✓' : s.num}
              </span>
              <span className="hidden sm:inline">{s.label}</span>
            </div>
          ))}
        </div>

        {/* STEP 1: SELECT BRANCH */}
        {step === 1 && (
          <div className="space-y-4">
            <h4 className="font-serif font-bold text-sm text-stone-900">
              Select Your Preferred Salon Sanctuary
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {branches.map((b) => {
                const isSelected = selectedBranchId === b.id;
                return (
                  <div
                    key={b.id}
                    onClick={() => setSelectedBranchId(b.id)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer space-y-2 ${
                      isSelected
                        ? 'border-[#8C2D4A] bg-[#FAF7F2] ring-2 ring-[#8C2D4A]/10'
                        : 'border-[#E8DFC8] bg-white hover:border-stone-400'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <strong className="font-serif font-bold text-base text-stone-900">
                        {b.name}
                      </strong>
                      {isSelected && <CheckCircle2 className="w-4 h-4 text-[#8C2D4A]" />}
                    </div>
                    <p className="text-[11px] text-stone-500 flex items-start gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#8C2D4A] shrink-0 mt-0.5" />
                      <span>{b.address}</span>
                    </p>
                    <div className="text-[10px] text-stone-400 pt-1 border-t border-[#F3EDE2] flex justify-between">
                      <span>Hours: {b.workingHours.weekdays}</span>
                      <span>{b.safetyRating}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 2: SELECT SERVICES */}
        {step === 2 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-serif font-bold text-sm text-stone-900">
                Choose Treatments ({selectedServiceIds.length} Selected)
              </h4>
              {selectedServiceIds.length > 0 && (
                <span className="text-xs font-bold text-[#8C2D4A]">
                  Total Duration: {formatDurationMinutes(totalDurationMinutes)} • Subtotal:{' '}
                  {formatINR(grossServicesPrice)}
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-96 overflow-y-auto pr-1">
              {services.map((srv) => {
                const isSelected = selectedServiceIds.includes(srv.id);
                return (
                  <div
                    key={srv.id}
                    onClick={() => handleToggleService(srv.id)}
                    className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-start justify-between gap-3 ${
                      isSelected
                        ? 'border-[#8C2D4A] bg-[#FAF7F2] ring-2 ring-[#8C2D4A]/10'
                        : 'border-[#E8DFC8] bg-white hover:border-stone-400'
                    }`}
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <strong className="text-stone-900 text-xs truncate">{srv.name}</strong>
                      </div>
                      <p className="text-[11px] text-stone-500 line-clamp-1">
                        {srv.shortDescription}
                      </p>
                      <div className="flex items-center gap-3 text-[10px] text-stone-400 font-mono">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {srv.baseDurationMinutes} mins
                        </span>
                        <strong className="text-[#8C2D4A]">{formatINR(srv.basePriceINR)}</strong>
                      </div>
                    </div>

                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => {}}
                      className="rounded border-stone-300 text-[#8C2D4A] focus:ring-[#8C2D4A] mt-1 shrink-0 cursor-pointer"
                    />
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 3: SPECIALIST & TIME */}
        {step === 3 && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Specialist Selector */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                  Select Preferred Specialist
                </label>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {specialists
                    .filter((s) => s.role === 'beautician')
                    .map((spec) => {
                      const isSelected = selectedSpecialistId === spec.id;
                      return (
                        <div
                          key={spec.id}
                          onClick={() => {
                            setSelectedSpecialistId(spec.id);
                            setSelectedTimeSlot('');
                          }}
                          className={`p-2.5 rounded-xl border transition-all cursor-pointer flex items-center gap-2.5 ${
                            isSelected
                              ? 'border-[#8C2D4A] bg-[#FAF7F2]'
                              : 'border-[#E8DFC8] bg-white hover:bg-stone-50'
                          }`}
                        >
                          <img
                            src={spec.avatarUrl}
                            alt={spec.name}
                            className="w-8 h-8 rounded-full object-cover border border-[#E8DFC8]"
                          />
                          <div className="min-w-0 flex-1">
                            <strong className="text-stone-900 block truncate text-xs">
                              {spec.name}
                            </strong>
                            <span className="text-[10px] text-stone-400 truncate block">
                              {spec.specialization}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>

              {/* Date & Slots Grid */}
              <div className="space-y-3">
                <Input
                  label="Treatment Date"
                  type="date"
                  min={new Date().toISOString().split('T')[0]}
                  value={selectedDate}
                  onChange={(e) => {
                    setSelectedDate(e.target.value);
                    setSelectedTimeSlot('');
                  }}
                  isRequired
                />

                <div>
                  <label className="block text-[10px] uppercase font-bold text-stone-500 mb-1">
                    Available Slots ({totalDurationMinutes} mins needed)
                  </label>
                  <div className="grid grid-cols-3 gap-1.5 max-h-36 overflow-y-auto p-1">
                    {availableSlots.map((slot) => {
                      const isSelected = selectedTimeSlot === slot.timeSlot;
                      return (
                        <button
                          key={slot.timeSlot}
                          type="button"
                          disabled={!slot.isAvailable}
                          onClick={() => setSelectedTimeSlot(slot.timeSlot)}
                          className={`p-1.5 rounded-lg text-center font-mono text-xs font-bold transition-all ${
                            !slot.isAvailable
                              ? 'bg-stone-100 text-stone-400 line-through cursor-not-allowed'
                              : isSelected
                              ? 'bg-[#8C2D4A] text-white'
                              : 'bg-white text-stone-800 border border-[#E8DFC8] hover:bg-[#FAF7F2]'
                          }`}
                        >
                          {slot.timeSlot}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 4: GUEST PROFILE & CLINICAL DIAGNOSTICS */}
        {step === 4 && (
          <div className="space-y-4">
            <Select
              label="Select Registered Member Profile"
              value={customerId}
              onChange={(e) => {
                setCustomerId(e.target.value);
                const found = registeredCustomers.find((c) => c.id === e.target.value);
                if (found) {
                  setCustomerName(found.name);
                  setCustomerPhone(found.phone);
                  setCustomerEmail(found.email);
                }
              }}
              options={[
                { value: '', label: 'Select Registered Client (or enter walk-in below)' },
                ...registeredCustomers.map((c) => ({
                  value: c.id,
                  label: `${c.name} (${c.membership?.tier || 'Standard'})`,
                })),
              ]}
            />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <Input
                label="Guest Full Name"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                isRequired
              />
              <Input
                label="Mobile Phone (+91)"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                isRequired
              />
              <Input
                label="Email Address"
                type="email"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
                Consultation & Hospitality Requests
              </label>
              <textarea
                rows={2}
                value={specialNotes}
                onChange={(e) => setSpecialNotes(e.target.value)}
                placeholder="Allergies, preferred styling room, beverage preference..."
                className="w-full text-xs text-stone-900 bg-white border border-[#E8DFC8] rounded-xl p-3 outline-none"
              />
            </div>
          </div>
        )}

        {/* STEP 5: REVIEW PRICING & CONFIRM */}
        {step === 5 && (
          <div className="space-y-4">
            {/* Booking Summary Box */}
            <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-2">
              <span className="text-[10px] uppercase font-bold text-stone-400 block">
                Session Itinerary Summary
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-stone-700">
                <div>Branch: <strong>{activeBranch.name}</strong></div>
                <div>Date: <strong>{formatHumanDate(selectedDate)}</strong></div>
                <div>Time Slot: <strong>{selectedTimeSlot} ({totalDurationMinutes} mins)</strong></div>
                <div>Specialist: <strong>{activeSpecialist?.name}</strong></div>
              </div>

              <div className="pt-2 border-t border-[#E8DFC8] space-y-1">
                <span className="text-[10px] uppercase font-bold text-stone-400 block">
                  Treatments ({selectedServices.length}):
                </span>
                {selectedServices.map((s, i) => (
                  <div key={i} className="flex justify-between text-stone-700 text-xs">
                    <span>• {s.name}</span>
                    <strong className="font-mono">{formatINR(s.basePriceINR)}</strong>
                  </div>
                ))}
              </div>
            </div>

            {/* Promo & Loyalty Vouchers */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3 bg-white rounded-xl border border-[#E8DFC8] space-y-1.5">
                <span className="text-[10px] uppercase font-bold text-stone-400 block">
                  Promo Voucher
                </span>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Coupon Code"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                    className="flex-1 bg-white border border-[#E8DFC8] rounded-lg px-2.5 py-1 text-xs outline-none uppercase font-mono"
                  />
                  <Button variant="outline" size="xs" onClick={handleApplyCoupon}>
                    Apply
                  </Button>
                </div>
                {appliedCoupon && (
                  <div className="text-[10px] text-emerald-700 font-bold">
                    Coupon {appliedCoupon.code} Applied (-{formatINR(couponDiscountINR)})
                  </div>
                )}
                {couponError && <p className="text-[10px] text-rose-600 font-medium">{couponError}</p>}
              </div>

              {activeCustomer && activeCustomer.loyaltyWallet?.totalPoints > 0 && (
                <div className="p-3 bg-amber-50/60 rounded-xl border border-amber-200/80 space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-[10px] uppercase font-bold text-amber-800">
                      Redeem Reward Points
                    </span>
                    <span className="text-[10px] text-amber-900 font-bold">
                      Bal: {activeCustomer.loyaltyWallet.totalPoints} pts
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      max={activeCustomer.loyaltyWallet.totalPoints}
                      value={redeemPoints || ''}
                      onChange={(e) => setRedeemPoints(Math.max(0, Number(e.target.value)))}
                      placeholder="Points to use..."
                      className="flex-1 bg-white border border-amber-300 rounded-lg px-2.5 py-1 text-xs outline-none"
                    />
                    <Button
                      variant="gold"
                      size="xs"
                      onClick={() => setRedeemPoints(activeCustomer.loyaltyWallet.totalPoints)}
                    >
                      Max
                    </Button>
                  </div>
                </div>
              )}
            </div>

            {/* Price Ledger */}
            <div className="p-4 rounded-2xl bg-white border border-[#E8DFC8] space-y-1.5 text-xs">
              <div className="flex justify-between text-stone-600">
                <span>Services Gross Total:</span>
                <span>{formatINR(grossServicesPrice)}</span>
              </div>
              {membershipDiscountINR > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Membership Privilege ({activeCustomer?.membership?.tier}):</span>
                  <span>-{formatINR(membershipDiscountINR)}</span>
                </div>
              )}
              {couponDiscountINR > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Coupon Discount:</span>
                  <span>-{formatINR(couponDiscountINR)}</span>
                </div>
              )}
              {loyaltyRedemption.rupeeDiscountINR > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Points Credit:</span>
                  <span>-{formatINR(loyaltyRedemption.rupeeDiscountINR)}</span>
                </div>
              )}
              <div className="flex justify-between text-stone-500 pt-1 border-t border-stone-100">
                <span>Estimated GST (18%):</span>
                <span>{formatINR(gstAmount)}</span>
              </div>
              <div className="flex justify-between text-base font-bold text-stone-900 pt-1.5 border-t border-stone-200">
                <span>Final Estimated Total:</span>
                <span className="text-[#8C2D4A] font-serif text-lg">{formatINR(estimatedTotal)}</span>
              </div>
            </div>
          </div>
        )}

        {/* Modal Navigation Buttons */}
        <div className="pt-4 border-t border-[#F3EDE2] flex items-center justify-between">
          {step > 1 ? (
            <Button
              variant="outline"
              size="sm"
              leftIcon={<ChevronLeft className="w-4 h-4" />}
              onClick={() => setStep((step - 1) as any)}
            >
              Previous
            </Button>
          ) : (
            <div />
          )}

          {step < 5 ? (
            <Button
              variant="primary"
              size="sm"
              rightIcon={<ChevronRight className="w-4 h-4" />}
              disabled={
                (step === 1 && !selectedBranchId) ||
                (step === 2 && selectedServiceIds.length === 0) ||
                (step === 3 && (!selectedSpecialistId || !selectedTimeSlot)) ||
                (step === 4 && (!customerName && !customerId))
              }
              onClick={() => setStep((step + 1) as any)}
            >
              Continue
            </Button>
          ) : (
            <Button
              variant="gold"
              size="sm"
              leftIcon={<Sparkles className="w-4 h-4" />}
              onClick={handleConfirmBooking}
            >
              Confirm Appointment
            </Button>
          )}
        </div>
      </div>
    </Modal>
  );
};
