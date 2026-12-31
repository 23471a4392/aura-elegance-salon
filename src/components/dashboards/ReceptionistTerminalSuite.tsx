import React, { useState } from 'react';
import { AppointmentCalendarView } from '../appointments/AppointmentCalendarView';
import { AppointmentListView } from '../appointments/AppointmentListView';
import { AppointmentDetailModal } from '../appointments/AppointmentDetailModal';
import { AppointmentRescheduleModal } from '../appointments/AppointmentRescheduleModal';
import { AppointmentCancelModal } from '../appointments/AppointmentCancelModal';
import { CustomerDirectory } from '../customers/CustomerDirectory';
import { CustomerProfileModal } from '../customers/CustomerProfileModal';
import { CustomerEditModal } from '../customers/CustomerEditModal';
import { BillingPOSModal } from '../billing/BillingPOSModal';
import { InvoiceHistoryView } from '../billing/InvoiceHistoryView';
import { BookingWizard } from '../booking/BookingWizard';
import { VoucherDirectoryView } from '../vouchers/VoucherDirectoryView';
import { GiftCardPurchaseModal } from '../offers/GiftCardPurchaseModal';
import { VisualGanttScheduler } from '../scheduling/VisualGanttScheduler';
import { DiagnosticFaceScanModal } from '../consultation/DiagnosticFaceScanModal';
import { DayEndFloatClosingModal } from '../billing/DayEndFloatClosingModal';
import { TouristGstRefundModal } from '../billing/TouristGstRefundModal';
import { ConciergeSecuritySuite } from '../valet/ConciergeSecuritySuite';
import { SanctuaryPantrySuite } from '../pantry/SanctuaryPantrySuite';
import { VoiceConciergeAutomationSuite } from '../voice/VoiceConciergeAutomationSuite';
import { SanctuaryValetEvFleetSuite } from '../valetfleet/SanctuaryValetEvFleetSuite';
import { MASTER_APPOINTMENTS_DATA } from '../../data/appointmentsData';
import { MASTER_CUSTOMER_PROFILES } from '../../data/customerProfilesData';
import { MASTER_STAFF_MEMBERS } from '../../data/staffData';
import { LUXURY_BRANCHES } from '../../data/branchesData';
import { LUXURY_SALON_SERVICES } from '../../data/servicesData';
import { EXPANDED_RETAIL_PRODUCTS } from '../../data/productsData';
import { PROMOTIONAL_COUPONS_DATA } from '../../data/couponsData';
import { MASTER_POS_INVOICES } from '../../data/invoicesData';
import { AppointmentDetailed } from '../../types/appointment';
import { CustomerProfileDetailed } from '../../types/customer';
import { DetailedPOSInvoice } from '../../types/billing';
import { Tabs } from '../ui/Tabs';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  Calendar,
  Users,
  Receipt,
  Plus,
  Clock,
  Sparkles,
  Gift,
  Layers,
  Scan,
  Calculator,
  Globe,
  Lock,
  Coffee,
  PhoneCall,
  BatteryCharging,
} from 'lucide-react';

export const ReceptionistTerminalSuite: React.FC = () => {
  const [activeTab, setActiveTab] = useState<
    | 'calendar'
    | 'gantt'
    | 'list'
    | 'guests'
    | 'security'
    | 'ev'
    | 'pantry'
    | 'voice'
    | 'billing'
    | 'invoices'
    | 'vouchers'
  >('calendar');

  const [appointments, setAppointments] = useState<AppointmentDetailed[]>(MASTER_APPOINTMENTS_DATA);
  const [customers, setCustomers] = useState<CustomerProfileDetailed[]>(MASTER_CUSTOMER_PROFILES);
  const [invoices, setInvoices] = useState<DetailedPOSInvoice[]>(MASTER_POS_INVOICES);

  // Selected date
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);

  // Modals state
  const [selectedAppointment, setSelectedAppointment] = useState<AppointmentDetailed | null>(null);
  const [rescheduleAppointment, setRescheduleAppointment] = useState<AppointmentDetailed | null>(null);
  const [cancelAppointment, setCancelAppointment] = useState<AppointmentDetailed | null>(null);
  const [selectedCustomer, setSelectedCustomer] = useState<CustomerProfileDetailed | null>(null);
  const [editCustomer, setEditCustomer] = useState<CustomerProfileDetailed | null>(null);
  const [isPOSOpen, setIsPOSOpen] = useState(false);
  const [posPrefillCustomerId, setPosPrefillCustomerId] = useState<string | undefined>(undefined);
  const [isBookingWizardOpen, setIsBookingWizardOpen] = useState(false);
  const [isGiftCardModalOpen, setIsGiftCardModalOpen] = useState(false);
  const [isDiagnosticScanOpen, setIsDiagnosticScanOpen] = useState(false);
  const [isDayEndFloatOpen, setIsDayEndFloatOpen] = useState(false);
  const [isTouristRefundOpen, setIsTouristRefundOpen] = useState(false);

  const tabs = [
    { id: 'calendar' as const, label: 'Floor Calendar Grid', icon: <Calendar className="w-3.5 h-3.5" /> },
    { id: 'gantt' as const, label: 'Multi-Lane Gantt & Collisions', icon: <Layers className="w-3.5 h-3.5" /> },
    { id: 'list' as const, label: `Bookings Queue (${appointments.length})`, icon: <Clock className="w-3.5 h-3.5" /> },
    { id: 'guests' as const, label: `Guest CRM (${customers.length})`, icon: <Users className="w-3.5 h-3.5" /> },
    { id: 'security' as const, label: 'Lockers, Valet & Vault', icon: <Lock className="w-3.5 h-3.5" /> },
    { id: 'ev' as const, label: 'Valet EV Rapid Charging & Chauffeur', icon: <BatteryCharging className="w-3.5 h-3.5" /> },
    { id: 'pantry' as const, label: 'Gourmet Barista & Pantry', icon: <Coffee className="w-3.5 h-3.5" /> },
    { id: 'voice' as const, label: 'Voice Concierge & Telephony', icon: <PhoneCall className="w-3.5 h-3.5" /> },
    { id: 'invoices' as const, label: `Tax Invoices (${invoices.length})`, icon: <Receipt className="w-3.5 h-3.5" /> },
    { id: 'vouchers' as const, label: 'Gift Vouchers', icon: <Gift className="w-3.5 h-3.5" /> },
  ];

  return (
    <div className="space-y-6 text-xs animate-fadeIn">
      {/* Front Desk Header */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-[#FAF7F2] via-white to-amber-50 border border-[#E8DFC8] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xs">
        <div className="space-y-1">
          <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-[#8C2D4A]/10 text-[#8C2D4A]">
            Front Desk Concierge Terminal
          </span>
          <h2 className="font-serif text-2xl font-bold text-stone-900">
            Aura Elegance Reception & Cashier Desk
          </h2>
          <p className="text-xs text-stone-500">
            Concierge: Pooja Varma • Indiranagar Flagship Sanctuary
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            leftIcon={<Scan className="w-4 h-4 text-[#8C2D4A]" />}
            onClick={() => setIsDiagnosticScanOpen(true)}
          >
            AI Dermal Scan
          </Button>

          <Button
            variant="outline"
            size="sm"
            leftIcon={<Calculator className="w-4 h-4 text-[#8C2D4A]" />}
            onClick={() => setIsDayEndFloatOpen(true)}
          >
            Day-End Float Lock
          </Button>

          <Button
            variant="outline"
            size="sm"
            leftIcon={<Globe className="w-4 h-4 text-[#8C2D4A]" />}
            onClick={() => setIsTouristRefundOpen(true)}
          >
            Tourist Tax Refund
          </Button>

          <Button
            variant="gold"
            size="sm"
            leftIcon={<Receipt className="w-4 h-4" />}
            onClick={() => {
              setPosPrefillCustomerId(undefined);
              setIsPOSOpen(true);
            }}
          >
            Open POS Terminal
          </Button>
          <Button
            variant="primary"
            size="sm"
            leftIcon={<Plus className="w-4 h-4" />}
            onClick={() => setIsBookingWizardOpen(true)}
          >
            New Appointment
          </Button>
        </div>
      </div>

      <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />

      {/* Tab 1: Calendar Grid */}
      {activeTab === 'calendar' && (
        <AppointmentCalendarView
          appointments={appointments}
          specialists={MASTER_STAFF_MEMBERS}
          selectedDate={selectedDate}
          onDateChange={setSelectedDate}
          onSelectAppointment={(apt) => setSelectedAppointment(apt)}
          onNewBookingAtSlot={() => setIsBookingWizardOpen(true)}
        />
      )}

      {/* Tab 1.5: Multi-Lane Visual Gantt */}
      {activeTab === 'gantt' && <VisualGanttScheduler />}

      {/* Tab 2: Bookings List */}
      {activeTab === 'list' && (
        <AppointmentListView
          appointments={appointments}
          onSelectAppointment={(apt) => setSelectedAppointment(apt)}
          onRescheduleAppointment={(apt) => setRescheduleAppointment(apt)}
          onCancelAppointment={(apt) => setCancelAppointment(apt)}
          onGenerateBill={(apt) => {
            setPosPrefillCustomerId(apt.customerId);
            setIsPOSOpen(true);
          }}
          onNewBookingClick={() => setIsBookingWizardOpen(true)}
        />
      )}

      {/* Tab 3: Customer CRM */}
      {activeTab === 'guests' && (
        <CustomerDirectory
          customers={customers}
          onSelectCustomer={(cust) => setSelectedCustomer(cust)}
          onEditCustomer={(cust) => setEditCustomer(cust)}
          onBookForCustomer={() => setIsBookingWizardOpen(true)}
        />
      )}

      {/* Tab 3.5: Lockers, Valet & Jewellery Vault */}
      {activeTab === 'security' && <ConciergeSecuritySuite />}

      {/* Tab 3.55: VIP Valet EV Rapid Charging & Chauffeur */}
      {activeTab === 'ev' && <SanctuaryValetEvFleetSuite />}

      {/* Tab 3.6: Barista & Gourmet Pantry */}
      {activeTab === 'pantry' && <SanctuaryPantrySuite />}

      {/* Tab 3.7: Voice Concierge & Telephony */}
      {activeTab === 'voice' && <VoiceConciergeAutomationSuite />}

      {/* Tab 4: Invoices Ledger */}
      {activeTab === 'invoices' && (
        <InvoiceHistoryView
          invoices={invoices}
          onSelectInvoice={() => {}}
          onOpenPOSModal={() => setIsPOSOpen(true)}
        />
      )}

      {/* Tab 5: Gift Vouchers */}
      {activeTab === 'vouchers' && (
        <VoucherDirectoryView
          onOpenIssueModal={() => setIsGiftCardModalOpen(true)}
        />
      )}

      {/* Appointment Detail Modal */}
      {selectedAppointment && (
        <AppointmentDetailModal
          isOpen={!!selectedAppointment}
          onClose={() => setSelectedAppointment(null)}
          appointment={selectedAppointment}
          onRescheduleClick={(apt) => setRescheduleAppointment(apt)}
          onCancelClick={(apt) => setCancelAppointment(apt)}
          onGenerateBillClick={(apt) => {
            setPosPrefillCustomerId(apt.customerId);
            setIsPOSOpen(true);
          }}
        />
      )}

      {/* Reschedule Modal */}
      {rescheduleAppointment && (
        <AppointmentRescheduleModal
          isOpen={!!rescheduleAppointment}
          onClose={() => setRescheduleAppointment(null)}
          appointment={rescheduleAppointment}
          specialist={MASTER_STAFF_MEMBERS.find((s) => s.id === rescheduleAppointment.primarySpecialistId) || null}
          existingAppointments={appointments}
          approvedLeaves={[]}
          onConfirmReschedule={(aptId, newDate, newSlot, newEndTime, reason) => {
            setAppointments(
              appointments.map((a) =>
                a.id === aptId
                  ? {
                      ...a,
                      appointmentDate: newDate,
                      overallStartTime: newSlot,
                      overallEndTime: newEndTime,
                      status: 'rescheduled',
                      reschedulingHistory: [
                        {
                          id: `resched-${Date.now()}`,
                          rescheduledAt: new Date().toISOString(),
                          rescheduledBy: 'receptionist',
                          rescheduledByName: 'Pooja Varma',
                          previousDate: a.appointmentDate,
                          previousTimeSlot: a.overallStartTime,
                          newDate,
                          newTimeSlot: newSlot,
                          reason,
                        },
                        ...(a.reschedulingHistory || []),
                      ],
                    }
                  : a
              )
            );
          }}
        />
      )}

      {/* Cancel Modal */}
      {cancelAppointment && (
        <AppointmentCancelModal
          isOpen={!!cancelAppointment}
          onClose={() => setCancelAppointment(null)}
          appointment={cancelAppointment}
          onConfirmCancel={(aptId, reasonCategory, detailedReason) => {
            setAppointments(
              appointments.map((a) =>
                a.id === aptId
                  ? {
                      ...a,
                      status: 'cancelled_by_salon',
                      cancellationRecord: {
                        cancelledAt: new Date().toISOString(),
                        cancelledBy: 'receptionist',
                        cancelledByName: 'Pooja Varma',
                        reasonCategory,
                        detailedReason,
                        refundInitiated: false,
                      },
                    }
                  : a
              )
            );
          }}
        />
      )}

      {/* Customer Profile Modal */}
      {selectedCustomer && (
        <CustomerProfileModal
          isOpen={!!selectedCustomer}
          onClose={() => setSelectedCustomer(null)}
          customer={selectedCustomer}
          onEditProfile={(c) => setEditCustomer(c)}
          onBookAppointment={() => setIsBookingWizardOpen(true)}
        />
      )}

      {/* Customer Edit Modal */}
      {editCustomer && (
        <CustomerEditModal
          isOpen={!!editCustomer}
          onClose={() => setEditCustomer(null)}
          customer={editCustomer}
          onSave={(updated) => {
            setCustomers(customers.map((c) => (c.id === updated.id ? updated : c)));
          }}
        />
      )}

      {/* POS Billing Modal */}
      {isPOSOpen && (
        <BillingPOSModal
          isOpen={isPOSOpen}
          onClose={() => setIsPOSOpen(false)}
          availableServices={LUXURY_SALON_SERVICES}
          availableProducts={EXPANDED_RETAIL_PRODUCTS}
          registeredCustomers={customers}
          availableCoupons={PROMOTIONAL_COUPONS_DATA}
          prefillCustomerId={posPrefillCustomerId}
          onInvoiceCreated={(newInv) => {
            setInvoices([newInv, ...invoices]);
          }}
        />
      )}

      {/* Booking Wizard */}
      {isBookingWizardOpen && (
        <BookingWizard
          isOpen={isBookingWizardOpen}
          onClose={() => setIsBookingWizardOpen(false)}
          branches={LUXURY_BRANCHES}
          services={LUXURY_SALON_SERVICES}
          specialists={MASTER_STAFF_MEMBERS}
          registeredCustomers={customers}
          availableCoupons={PROMOTIONAL_COUPONS_DATA}
          existingAppointments={appointments}
          approvedLeaves={[]}
          onBookingConfirmed={(newApt) => {
            setAppointments([newApt, ...appointments]);
          }}
        />
      )}

      {/* Gift Card Modal */}
      {isGiftCardModalOpen && (
        <GiftCardPurchaseModal
          isOpen={isGiftCardModalOpen}
          onClose={() => setIsGiftCardModalOpen(false)}
          onPurchase={() => {
            alert('Gift voucher generated successfully!');
          }}
        />
      )}

      {/* AI Dermal Diagnostic Scan Modal */}
      {isDiagnosticScanOpen && (
        <DiagnosticFaceScanModal
          isOpen={isDiagnosticScanOpen}
          onClose={() => setIsDiagnosticScanOpen(false)}
          customerName="Ananya Reddy"
          onApplyPrescription={(ids) => {
            setIsBookingWizardOpen(true);
          }}
        />
      )}

      {/* Day-End Float Closing Modal */}
      {isDayEndFloatOpen && (
        <DayEndFloatClosingModal
          isOpen={isDayEndFloatOpen}
          onClose={() => setIsDayEndFloatOpen(false)}
        />
      )}

      {/* International Tourist GST Refund Modal */}
      {isTouristRefundOpen && (
        <TouristGstRefundModal
          isOpen={isTouristRefundOpen}
          onClose={() => setIsTouristRefundOpen(false)}
          invoiceNumber="INV-2026-0814"
          invoiceTotalINR={48500}
        />
      )}
    </div>
  );
};
