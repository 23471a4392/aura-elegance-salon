import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { ServiceCategory } from '../../types';
import {
  X,
  Calendar,
  Clock,
  User,
  Sparkles,
  Scissors,
  Check,
  ChevronRight,
  ChevronLeft,
  Star,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface BookingWizardModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedServiceId?: string;
}

const CATEGORY_NAMES: { id: ServiceCategory; label: string; icon: string }[] = [
  { id: 'laser', label: 'Laser Treatment', icon: '⚡' },
  { id: 'waxing', label: 'Waxing', icon: '🍯' },
  { id: 'threading', label: 'Threading', icon: '🧵' },
  { id: 'haircuts', label: 'Haircuts & Styling', icon: '✂️' },
  { id: 'hair_services', label: 'Hair Spa & Care', icon: '✨' },
  { id: 'facial', label: 'Facial & Clean Up', icon: '🌸' },
  { id: 'manicure_pedicure', label: 'Mani & Pedi', icon: '💅' },
  { id: 'makeup_bridal', label: 'Makeup & Bridal', icon: '👑' },
];

const TIME_SLOTS = [
  '09:30 AM',
  '10:30 AM',
  '11:30 AM',
  '01:00 PM',
  '02:30 PM',
  '04:00 PM',
  '05:30 PM',
  '06:45 PM',
];

export const BookingWizardModal: React.FC<BookingWizardModalProps> = ({
  isOpen,
  onClose,
  preselectedServiceId,
}) => {
  const { services, users, leaves, appointments, currentUser, createBooking } = useApp();

  // 8 steps
  const [step, setStep] = useState(1);

  // Selections
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>('laser');
  const [selectedServiceId, setSelectedServiceId] = useState<string>('');
  const [selectedBeauticianId, setSelectedBeauticianId] = useState<string>('');
  const [selectedDate, setSelectedDate] = useState<string>(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('');
  const [customerName, setCustomerName] = useState(currentUser?.name || '');
  const [customerPhone, setCustomerPhone] = useState(currentUser?.phone || '');
  const [specialRequest, setSpecialRequest] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Handle preselected service if any
  useEffect(() => {
    if (preselectedServiceId) {
      const srv = services.find((s) => s.id === preselectedServiceId);
      if (srv) {
        setSelectedCategory(srv.category);
        setSelectedServiceId(srv.id);
        setStep(3); // Jump directly to choosing beautician!
      }
    } else {
      // Default to first service in laser
      const firstLaser = services.find((s) => s.category === 'laser');
      if (firstLaser) setSelectedServiceId(firstLaser.id);
    }
  }, [preselectedServiceId, services]);

  useEffect(() => {
    if (currentUser) {
      setCustomerName(currentUser.name || '');
      setCustomerPhone(currentUser.phone || '');
    }
  }, [currentUser]);

  if (!isOpen) return null;

  // Filtered services for current category
  const filteredServices = services.filter((s) => s.category === selectedCategory);
  const currentSelectedService = services.find((s) => s.id === selectedServiceId);

  // Eligible beauticians:
  // Must match specializations, work that day, not on approved leave
  const eligibleBeauticians = users.filter((u) => {
    if (u.role !== 'beautician' || !u.specialization) return false;
    if (!currentSelectedService) return true;

    // Must be qualified
    const isSpecialist = currentSelectedService.eligibleSpecializations.includes(
      u.specialization
    );
    if (!isSpecialist) return false;

    // Check if on approved leave on selectedDate
    const onLeave = leaves.some(
      (l) =>
        l.employeeId === u.id &&
        l.status === 'approved' &&
        selectedDate >= l.fromDate &&
        selectedDate <= l.toDate
    );
    if (onLeave) return false;

    return true;
  });

  const currentSelectedBeautician = users.find((u) => u.id === selectedBeauticianId);

  // Check which time slots are already booked for the selected beautician on that date
  const isSlotBooked = (slot: string) => {
    if (!selectedBeauticianId || !selectedDate) return false;
    return appointments.some(
      (a) =>
        a.beauticianId === selectedBeauticianId &&
        a.date === selectedDate &&
        a.timeSlot === slot &&
        a.status !== 'cancelled' &&
        a.status !== 'rejected'
    );
  };

  const handleNext = () => {
    setErrorMessage('');
    if (step === 1) {
      // Pick first service of category if none selected
      if (!selectedServiceId || currentSelectedService?.category !== selectedCategory) {
        const first = filteredServices[0];
        if (first) setSelectedServiceId(first.id);
      }
      setStep(2);
    } else if (step === 2) {
      if (!selectedServiceId) {
        setErrorMessage('Please select a specific service or body area.');
        return;
      }
      // Auto select first eligible beautician if none selected
      if (!selectedBeauticianId && eligibleBeauticians.length > 0) {
        setSelectedBeauticianId(eligibleBeauticians[0].id);
      }
      setStep(3);
    } else if (step === 3) {
      if (!selectedBeauticianId) {
        setErrorMessage('Please select your preferred beautician.');
        return;
      }
      setStep(4);
    } else if (step === 4) {
      if (!selectedDate) {
        setErrorMessage('Please select a booking date.');
        return;
      }
      setStep(5);
    } else if (step === 5) {
      if (!selectedTimeSlot) {
        setErrorMessage('Please select an available time slot.');
        return;
      }
      setStep(6);
    } else if (step === 6) {
      if (!customerName.trim() || !customerPhone.trim()) {
        setErrorMessage('Please provide your name and phone number.');
        return;
      }
      setStep(7);
    } else if (step === 7) {
      setStep(8);
    }
  };

  const handleBack = () => {
    setErrorMessage('');
    if (step > 1) setStep(step - 1);
  };

  const handleConfirmBooking = () => {
    const result = createBooking({
      serviceId: selectedServiceId,
      beauticianId: selectedBeauticianId,
      date: selectedDate,
      timeSlot: selectedTimeSlot,
      customerName,
      customerPhone,
      specialRequest,
    });

    if (!result.success) {
      setErrorMessage(result.message);
      return;
    }

    setBookingSuccess(true);
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#8C2D4A', '#D4AF37', '#FAF7F2'],
    });
  };

  const resetAndClose = () => {
    setBookingSuccess(false);
    setStep(1);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-[#E8DFC8] flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#2D2422] text-[#F3EDE2] border-b border-stone-800">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#8C2D4A] flex items-center justify-center text-[#D4AF37]">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-base tracking-wide">
                Book Your Luxury Experience
              </h3>
              <p className="text-[11px] text-[#D4AF37] font-medium">
                Step {step} of 8: {
                  [
                    'Service Category',
                    'Specific Service / Body Area',
                    'Specialist Beautician',
                    'Preferred Date',
                    'Available Time Slot',
                    'Your Details',
                    'Special Requests',
                    'Review & Confirm',
                  ][step - 1]
                }
              </p>
            </div>
          </div>
          <button
            onClick={resetAndClose}
            className="p-1.5 text-stone-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Progress Bar */}
        <div className="w-full bg-[#F3EDE2] h-1.5">
          <div
            className="bg-[#8C2D4A] h-1.5 transition-all duration-300"
            style={{ width: `${(step / 8) * 100}%` }}
          />
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 bg-[#FAF7F2]">
          {errorMessage && (
            <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
              <span>{errorMessage}</span>
            </div>
          )}

          {bookingSuccess ? (
            <div className="py-12 text-center">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center mb-4 shadow-md">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="font-serif text-2xl font-bold text-stone-900 mb-2">
                Booking Request Sent!
              </h4>
              <p className="text-stone-600 text-sm max-w-md mx-auto mb-6">
                Your appointment for <span className="font-semibold text-[#8C2D4A]">{currentSelectedService?.name}</span> with{' '}
                <span className="font-semibold text-[#8C2D4A]">{currentSelectedBeautician?.name}</span> on{' '}
                <span className="font-semibold">{selectedDate}</span> at{' '}
                <span className="font-semibold">{selectedTimeSlot}</span> has been dispatched.
              </p>
              <div className="bg-white p-4 rounded-xl border border-[#E8DFC8] max-w-md mx-auto text-xs text-left mb-6 space-y-1 text-stone-600">
                <p className="text-emerald-700 font-semibold mb-1">
                  ✨ Notification Workflow Active:
                </p>
                <p>• Targeted notification sent immediately to {currentSelectedBeautician?.name}.</p>
                <p>• Once accepted, you will receive an instant confirmation update.</p>
                <p>• Estimated total: ₹{currentSelectedService?.price.toLocaleString('en-IN')}</p>
              </div>
              <button
                onClick={resetAndClose}
                className="px-6 py-2.5 bg-[#8C2D4A] hover:bg-[#6E1F36] text-white font-medium text-sm rounded-xl shadow-md transition-all"
              >
                Close & View My Appointments
              </button>
            </div>
          ) : (
            <>
              {/* STEP 1: Select Category */}
              {step === 1 && (
                <div>
                  <h4 className="font-serif font-bold text-lg text-stone-900 mb-1">
                    1. Choose Service Category
                  </h4>
                  <p className="text-xs text-stone-500 mb-5">
                    Select a wellness discipline to view dedicated treatments and exact pricing.
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {CATEGORY_NAMES.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => {
                          setSelectedCategory(cat.id);
                          const matching = services.filter((s) => s.category === cat.id);
                          if (matching.length > 0) setSelectedServiceId(matching[0].id);
                        }}
                        className={`p-4 rounded-xl text-left border transition-all flex flex-col items-center justify-center text-center gap-2 ${
                          selectedCategory === cat.id
                            ? 'bg-white border-[#8C2D4A] ring-2 ring-[#8C2D4A]/20 shadow-md'
                            : 'bg-white/70 border-[#E8DFC8] hover:bg-white hover:border-[#D4AF37]'
                        }`}
                      >
                        <span className="text-2xl">{cat.icon}</span>
                        <span className="text-xs font-semibold text-stone-800">{cat.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 2: Specific Service / Body Area */}
              {step === 2 && (
                <div>
                  <h4 className="font-serif font-bold text-lg text-stone-900 mb-1">
                    2. Select Specific Service / Body Area
                  </h4>
                  <p className="text-xs text-stone-500 mb-4">
                    Each treatment and body area is individually formulated with custom duration and pricing.
                  </p>
                  <div className="space-y-2.5 max-h-[50vh] overflow-y-auto pr-1">
                    {filteredServices.map((srv) => (
                      <div
                        key={srv.id}
                        onClick={() => setSelectedServiceId(srv.id)}
                        className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                          selectedServiceId === srv.id
                            ? 'bg-white border-[#8C2D4A] ring-2 ring-[#8C2D4A]/20 shadow-sm'
                            : 'bg-white/70 border-[#E8DFC8] hover:bg-white'
                        }`}
                      >
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h5 className="text-sm font-bold text-stone-900">{srv.name}</h5>
                            {srv.isPopular && (
                              <span className="text-[10px] bg-[#8C2D4A]/10 text-[#8C2D4A] px-2 py-0.5 rounded-full font-semibold">
                                Popular
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-stone-500 line-clamp-1">{srv.description}</p>
                          <div className="flex items-center gap-4 mt-2 text-[11px] text-stone-600">
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3 text-[#D4AF37]" /> {srv.durationMinutes} mins
                            </span>
                            <span className="flex items-center gap-1">
                              <Star className="w-3 h-3 fill-amber-400 text-amber-400" /> {srv.rating} ({srv.reviewsCount})
                            </span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-base font-bold text-[#8C2D4A]">
                            ₹{srv.price.toLocaleString('en-IN')}
                          </div>
                          <div className="w-5 h-5 rounded-full border border-stone-300 flex items-center justify-center ml-auto mt-1">
                            {selectedServiceId === srv.id && (
                              <div className="w-3 h-3 rounded-full bg-[#8C2D4A]" />
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 3: Preferred Beautician */}
              {step === 3 && (
                <div>
                  <h4 className="font-serif font-bold text-lg text-stone-900 mb-1">
                    3. Choose Qualified Beautician
                  </h4>
                  <p className="text-xs text-stone-500 mb-4">
                    Showing certified specialists qualified for <span className="font-semibold text-[#8C2D4A]">{currentSelectedService?.name}</span>.
                  </p>
                  {eligibleBeauticians.length === 0 ? (
                    <div className="p-8 bg-amber-50 rounded-xl border border-amber-200 text-center text-amber-900 text-xs">
                      All certified specialists for this service are currently on scheduled leave or off-duty for this date. Please select another date.
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {eligibleBeauticians.map((beautician) => (
                        <div
                          key={beautician.id}
                          onClick={() => setSelectedBeauticianId(beautician.id)}
                          className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center gap-3.5 ${
                            selectedBeauticianId === beautician.id
                              ? 'bg-white border-[#8C2D4A] ring-2 ring-[#8C2D4A]/20 shadow-md'
                              : 'bg-white/70 border-[#E8DFC8] hover:bg-white'
                          }`}
                        >
                          <img
                            src={beautician.avatar}
                            alt={beautician.name}
                            className="w-13 h-13 rounded-full object-cover border border-[#E8DFC8]"
                          />
                          <div className="flex-1 min-w-0">
                            <h5 className="text-sm font-bold text-stone-900 truncate">
                              {beautician.name}
                            </h5>
                            <p className="text-xs text-[#8C2D4A] font-medium">
                              {beautician.specialization}
                            </p>
                            <div className="flex items-center gap-2 mt-1 text-[11px] text-stone-500">
                              <span className="flex items-center gap-0.5">
                                <Star className="w-3 h-3 fill-amber-400 text-amber-400" /> {beautician.rating}
                              </span>
                              <span>•</span>
                              <span>{beautician.shiftHours}</span>
                            </div>
                          </div>
                          <div className="w-5 h-5 rounded-full border border-stone-300 flex items-center justify-center">
                            {selectedBeauticianId === beautician.id && (
                              <div className="w-3 h-3 rounded-full bg-[#8C2D4A]" />
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* STEP 4: Date */}
              {step === 4 && (
                <div>
                  <h4 className="font-serif font-bold text-lg text-stone-900 mb-1">
                    4. Select Appointment Date
                  </h4>
                  <p className="text-xs text-stone-500 mb-4">
                    Appointments can be scheduled for today or up to 30 days in advance.
                  </p>
                  <div className="max-w-md bg-white p-5 rounded-xl border border-[#E8DFC8] space-y-4">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600">
                      Date
                    </label>
                    <input
                      type="date"
                      min={new Date().toISOString().split('T')[0]}
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-lg border border-stone-300 bg-stone-50 text-stone-900 text-sm focus:outline-none focus:border-[#8C2D4A]"
                    />
                    <div className="text-xs text-stone-500 bg-[#FAF7F2] p-3 rounded-lg border border-[#E8DFC8]">
                      Selected Specialist: <span className="font-semibold text-stone-800">{currentSelectedBeautician?.name}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 5: Time Slot */}
              {step === 5 && (
                <div>
                  <h4 className="font-serif font-bold text-lg text-stone-900 mb-1">
                    5. Select Available Time Slot
                  </h4>
                  <p className="text-xs text-stone-500 mb-4">
                    Double booking is strictly prevented. Slots already taken are disabled.
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {TIME_SLOTS.map((slot) => {
                      const booked = isSlotBooked(slot);
                      return (
                        <button
                          key={slot}
                          disabled={booked}
                          type="button"
                          onClick={() => setSelectedTimeSlot(slot)}
                          className={`p-3.5 rounded-xl border text-center transition-all ${
                            booked
                              ? 'bg-stone-100 border-stone-200 text-stone-400 cursor-not-allowed line-through'
                              : selectedTimeSlot === slot
                              ? 'bg-[#8C2D4A] text-white border-[#8C2D4A] shadow-md font-semibold'
                              : 'bg-white border-[#E8DFC8] text-stone-800 hover:border-[#D4AF37]'
                          }`}
                        >
                          <div className="text-xs font-medium">{slot}</div>
                          <div className="text-[10px] mt-0.5 opacity-80">
                            {booked ? 'Booked' : 'Available'}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 6: Customer Details */}
              {step === 6 && (
                <div>
                  <h4 className="font-serif font-bold text-lg text-stone-900 mb-1">
                    6. Customer Contact Details
                  </h4>
                  <p className="text-xs text-stone-500 mb-4">
                    We will send your booking confirmation and digital invoice to these details.
                  </p>
                  <div className="max-w-md bg-white p-5 rounded-xl border border-[#E8DFC8] space-y-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="e.g. Ananya Deshmukh"
                        className="w-full px-4 py-2.5 rounded-lg border border-stone-300 bg-stone-50 text-stone-900 text-sm focus:outline-none focus:border-[#8C2D4A]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="e.g. +91 98765 43210"
                        className="w-full px-4 py-2.5 rounded-lg border border-stone-300 bg-stone-50 text-stone-900 text-sm focus:outline-none focus:border-[#8C2D4A]"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 7: Special Requests */}
              {step === 7 && (
                <div>
                  <h4 className="font-serif font-bold text-lg text-stone-900 mb-1">
                    7. Special Requests & Skin/Hair Notes
                  </h4>
                  <p className="text-xs text-stone-500 mb-4">
                    Let our specialists know if you have sensitive skin, allergies, or styling preferences.
                  </p>
                  <div className="bg-white p-5 rounded-xl border border-[#E8DFC8] space-y-3">
                    <textarea
                      rows={4}
                      value={specialRequest}
                      onChange={(e) => setSpecialRequest(e.target.value)}
                      placeholder="e.g. Sensitive to strong fragrances, please use cooling aloe gel..."
                      className="w-full p-3.5 rounded-lg border border-stone-300 bg-stone-50 text-stone-900 text-xs focus:outline-none focus:border-[#8C2D4A]"
                    />
                    <p className="text-[11px] text-stone-400">
                      Optional: You can leave this blank if you have no specific requests.
                    </p>
                  </div>
                </div>
              )}

              {/* STEP 8: Confirmation Summary */}
              {step === 8 && (
                <div>
                  <h4 className="font-serif font-bold text-lg text-stone-900 mb-1">
                    8. Review & Confirm Booking
                  </h4>
                  <p className="text-xs text-stone-500 mb-4">
                    Please review all details before sending the request to the specialist.
                  </p>
                  <div className="bg-white p-5 rounded-xl border border-[#E8DFC8] space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-[#E8DFC8]">
                      <div>
                        <span className="text-[10px] uppercase font-semibold text-[#8C2D4A]">
                          Selected Service
                        </span>
                        <h5 className="font-bold text-base text-stone-900">
                          {currentSelectedService?.name}
                        </h5>
                        <p className="text-xs text-stone-500">
                          Duration: {currentSelectedService?.durationMinutes} mins
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-[#8C2D4A]">
                          ₹{currentSelectedService?.price.toLocaleString('en-IN')}
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-xs">
                      <div>
                        <span className="text-stone-400 font-medium">Specialist:</span>
                        <p className="font-semibold text-stone-800">
                          {currentSelectedBeautician?.name}
                        </p>
                        <p className="text-stone-500 text-[11px]">
                          {currentSelectedBeautician?.specialization}
                        </p>
                      </div>
                      <div>
                        <span className="text-stone-400 font-medium">Schedule:</span>
                        <p className="font-semibold text-stone-800">{selectedDate}</p>
                        <p className="text-stone-500 text-[11px]">{selectedTimeSlot}</p>
                      </div>
                      <div>
                        <span className="text-stone-400 font-medium">Client Name:</span>
                        <p className="font-semibold text-stone-800">{customerName}</p>
                      </div>
                      <div>
                        <span className="text-stone-400 font-medium">Contact:</span>
                        <p className="font-semibold text-stone-800">{customerPhone}</p>
                      </div>
                    </div>

                    {specialRequest && (
                      <div className="text-xs bg-[#FAF7F2] p-3 rounded-lg border border-[#E8DFC8]">
                        <span className="font-semibold text-stone-700">Special Notes: </span>
                        <span className="text-stone-600">{specialRequest}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Modal Footer Controls */}
        {!bookingSuccess && (
          <div className="px-6 py-4 bg-white border-t border-[#E8DFC8] flex items-center justify-between">
            <button
              type="button"
              onClick={handleBack}
              disabled={step === 1}
              className={`flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg transition-colors ${
                step === 1
                  ? 'text-stone-300 cursor-not-allowed'
                  : 'text-stone-700 hover:bg-stone-100'
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              Back
            </button>

            <div className="flex items-center gap-3">
              {step < 8 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="flex items-center gap-1.5 px-5 py-2.5 bg-[#8C2D4A] hover:bg-[#6E1F36] text-white text-xs font-semibold rounded-xl shadow-sm transition-all"
                >
                  Continue
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleConfirmBooking}
                  className="flex items-center gap-2 px-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-md transition-all"
                >
                  <Check className="w-4 h-4" />
                  Confirm & Send Request
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
