export type DetailedAppointmentStatus =
  | 'requested'
  | 'confirmed'
  | 'customer_checked_in'
  | 'in_preparation'
  | 'service_in_progress'
  | 'service_completed'
  | 'billed'
  | 'rescheduled'
  | 'cancelled_by_customer'
  | 'cancelled_by_salon'
  | 'no_show';

export interface AppointmentServiceItem {
  serviceId: string;
  serviceName: string;
  category: string;
  bodyArea?: string;
  price: number;
  durationMinutes: number;
  assignedSpecialistId: string;
  assignedSpecialistName: string;
  startTime?: string;
  endTime?: string;
  status: 'pending' | 'in_progress' | 'completed' | 'skipped' | 'scheduled' | 'rescheduled' | 'cancelled' | string;
  roomOrChairAssigned?: string;
  consumablesUsedSummary?: string;
}

export interface ReschedulingAuditRecord {
  id: string;
  rescheduledAt: string;
  rescheduledBy: 'customer' | 'staff' | 'manager' | 'receptionist' | string;
  rescheduledByName: string;
  previousDate: string;
  previousTimeSlot: string;
  newDate: string;
  newTimeSlot: string;
  reason: string;
  customerNotifiedViaSMS?: boolean;
}

export interface CancellationAuditRecord {
  id?: string;
  cancelledAt: string;
  cancelledBy: 'customer' | 'salon_manager' | 'receptionist' | 'specialist' | string;
  cancelledByName: string;
  reasonCategory:
    | 'Client Schedule Conflict'
    | 'Health / Illness'
    | 'Specialist Emergency Leave'
    | 'Bad Weather / Transit Delay'
    | 'Salon Technical Maintenance'
    | 'Duplicate Booking'
    | 'Other'
    | string;
  detailedReason: string;
  wasRefundProcessed?: boolean;
  refundInitiated?: boolean;
  refundOrCreditNoteId?: string;
}

export interface TreatmentSuiteAllocation {
  roomId?: string;
  suiteId?: string;
  roomName: string;
  roomType?: 'Laser Suite' | 'Facial Chamber' | 'Hair Couture Station' | 'Nail Bar Station' | 'Bridal Lounge' | 'Spa Room' | string;
  chairOrBedNumber?: number | string;
  sanitizationVerified?: boolean;
  sanitizedByStaffId?: string;
}

export interface AppointmentDetailed {
  id: string;
  bookingReferenceNumber: string; // e.g. "APT-2026-BLR-0891"
  customerId: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  customerMembershipTier?: string;
  branchId: string;
  branchName: string;
  branchAddress: string;
  appointmentDate: string; // YYYY-MM-DD
  overallStartTime: string; // e.g. "10:00 AM"
  overallEndTime: string;   // e.g. "11:30 AM"
  totalDurationMinutes: number | string;
  totalServicePrice: number;
  estimatedTaxAmount: number;
  finalEstimatedTotal: number;
  status: DetailedAppointmentStatus;
  primarySpecialistId: string;
  primarySpecialistName: string;
  serviceItems: AppointmentServiceItem[];
  suiteAllocation?: TreatmentSuiteAllocation;
  specialRequestsOrPreferences?: string;
  allergiesAlertNotes?: string;
  patchTestRequired?: boolean;
  patchTestCompleted?: boolean;
  reschedulingHistory?: ReschedulingAuditRecord[];
  cancellationRecord?: CancellationAuditRecord;
  createdAt: string;
  confirmedAt?: string;
  clientArrivedAt?: string;
  serviceStartedAt?: string;
  serviceCompletedAt?: string;
  billId?: string;
  bookingSource?: string;
  clientConsultationNotes?: string;
  feedbackSubmitted?: boolean;
  feedbackRating?: number;
  updatedAt?: string;
}

export interface CalendarTimeSlot {
  time: string; // "09:00 AM"
  hour24: number;
  minute: number;
  isPeakHour: boolean;
}

export interface SpecialistAvailabilitySlot {
  timeSlot: string;
  isAvailable: boolean;
  reasonIfUnavailable?: 'Already Booked' | 'On Leave' | 'Shift Not Started' | 'Shift Concluded' | 'Weekly Off' | 'Sanitization Buffer';
  conflictingAppointmentId?: string;
  conflictingCustomerName?: string;
}

export interface CalendarDayOverview {
  date: string;
  branchId: string;
  totalBookings: number;
  confirmedCount: number;
  inProgressCount: number;
  completedCount: number;
  cancelledCount: number;
  revenueProjectedINR: number;
  availableStaffCount: number;
  occupiedChairsPercentage: number;
  appointments: AppointmentDetailed[];
}

export interface AppointmentWaitlistEntry {
  id: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  serviceId: string;
  serviceName: string;
  preferredSpecialistId?: string;
  preferredDate: string;
  preferredTimeWindow: 'Morning (09am-12pm)' | 'Afternoon (12pm-04pm)' | 'Evening (04pm-08pm)' | 'Anytime';
  status: 'waiting' | 'slot_offered' | 'booked' | 'expired';
  createdAt: string;
  notes?: string;
}
