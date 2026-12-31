import { AppointmentDetailed, SpecialistAvailabilitySlot, CalendarTimeSlot } from '../types/appointment';
import { StaffMemberDetailed, ShiftSchedule } from '../types/staff';
import { LeaveRequest } from '../types';

export const SALON_OPEN_HOUR = 8.5; // 08:30 AM
export const SALON_CLOSE_HOUR = 20.5; // 08:30 PM
export const SANITIZATION_BUFFER_MINUTES = 10; // 10 min clinical cleaning between clients

/**
 * Converts "HH:MM AM/PM" format to minutes from midnight.
 */
export function timeStringToMinutes(timeStr: string): number {
  if (!timeStr) return 0;
  const parts = timeStr.trim().split(' ');
  if (parts.length < 2) return 0;

  const [time, modifier] = parts;
  let [hours, minutes] = time.split(':').map(Number);

  if (modifier === 'PM' && hours < 12) hours += 12;
  if (modifier === 'AM' && hours === 12) hours = 0;

  return hours * 60 + (minutes || 0);
}

/**
 * Converts minutes from midnight to "HH:MM AM/PM" format.
 */
export function minutesToTimeString(totalMinutes: number): string {
  let hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  const modifier = hours >= 12 ? 'PM' : 'AM';

  if (hours > 12) hours -= 12;
  if (hours === 0) hours = 12;

  const paddedHours = hours < 10 ? `0${hours}` : `${hours}`;
  const paddedMinutes = minutes < 10 ? `0${minutes}` : `${minutes}`;

  return `${paddedHours}:${paddedMinutes} ${modifier}`;
}

/**
 * Generates all standard salon appointment time-slots for a day with given interval.
 */
export function generateDayTimeSlots(intervalMinutes: number = 30): CalendarTimeSlot[] {
  const slots: CalendarTimeSlot[] = [];
  const startMinutes = SALON_OPEN_HOUR * 60;
  const endMinutes = SALON_CLOSE_HOUR * 60;

  for (let m = startMinutes; m < endMinutes; m += intervalMinutes) {
    const hour24 = Math.floor(m / 60);
    const minute = m % 60;
    const isPeakHour = (hour24 >= 11 && hour24 <= 14) || (hour24 >= 17 && hour24 <= 19);

    slots.push({
      time: minutesToTimeString(m),
      hour24,
      minute,
      isPeakHour,
    });
  }

  return slots;
}

/**
 * Checks if a requested time range overlaps with an existing appointment (including buffer).
 */
export function checkIntervalOverlap(
  reqStartMin: number,
  reqEndMin: number,
  existingStartMin: number,
  existingEndMin: number,
  includeSanitizationBuffer: boolean = true
): boolean {
  const effectiveExistingEnd = includeSanitizationBuffer
    ? existingEndMin + SANITIZATION_BUFFER_MINUTES
    : existingEndMin;

  // Overlap occurs if requested start < existing end AND requested end > existing start
  return reqStartMin < effectiveExistingEnd && reqEndMin > existingStartMin;
}

/**
 * Computes availability status for all daily time slots for a specific specialist.
 */
export function evaluateSpecialistSlotsAvailability(
  specialist: StaffMemberDetailed,
  targetDate: string, // YYYY-MM-DD
  serviceDurationMinutes: number,
  existingAppointments: AppointmentDetailed[],
  approvedLeaves: LeaveRequest[]
): SpecialistAvailabilitySlot[] {
  const slots = generateDayTimeSlots(30);
  const targetDayName = new Date(targetDate).toLocaleDateString('en-US', { weekday: 'long' }) as any;

  // 1. Check if specialist is on approved leave for targetDate
  const isOnLeave = approvedLeaves.some(
    (l) => l.employeeId === specialist.id && l.status === 'approved' && targetDate >= l.fromDate && targetDate <= l.toDate
  );

  // 2. Check if specialist works on this day of week
  const sched = specialist.schedule || specialist.shiftSchedule || {
    startTime: '09:00 AM',
    endTime: '07:00 PM',
    breakStartTime: '01:00 PM',
    breakEndTime: '01:45 PM',
    weeklyOffDays: ['Sunday'],
    workingDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  };

  const weeklyOff = sched.weeklyOffDays || ['Sunday'];
  const workingDays = sched.workingDays || ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  const isWeeklyOff = weeklyOff.includes(targetDayName as any) ||
    !workingDays.includes(targetDayName as any);

  // Filter non-cancelled appointments for this specialist on this date
  const specialistAppointmentsOnDate = existingAppointments.filter(
    (a) =>
      a.primarySpecialistId === specialist.id &&
      a.appointmentDate === targetDate &&
      a.status !== 'cancelled_by_customer' &&
      a.status !== 'cancelled_by_salon' &&
      a.status !== 'no_show'
  );

  const shiftStartMin = timeStringToMinutes(sched.startTime || '09:00 AM');
  const shiftEndMin = timeStringToMinutes(sched.endTime || '07:00 PM');
  const breakStartMin = sched.breakStartTime ? timeStringToMinutes(sched.breakStartTime) : -1;
  const breakEndMin = sched.breakEndTime ? timeStringToMinutes(sched.breakEndTime) : -1;

  return slots.map((slot) => {
    const slotStartMin = timeStringToMinutes(slot.time);
    const slotEndMin = slotStartMin + serviceDurationMinutes;

    if (isOnLeave) {
      return {
        timeSlot: slot.time,
        isAvailable: false,
        reasonIfUnavailable: 'On Leave',
      };
    }

    if (isWeeklyOff) {
      return {
        timeSlot: slot.time,
        isAvailable: false,
        reasonIfUnavailable: 'Weekly Off',
      };
    }

    if (slotStartMin < shiftStartMin) {
      return {
        timeSlot: slot.time,
        isAvailable: false,
        reasonIfUnavailable: 'Shift Not Started',
      };
    }

    if (slotEndMin > shiftEndMin) {
      return {
        timeSlot: slot.time,
        isAvailable: false,
        reasonIfUnavailable: 'Shift Concluded',
      };
    }

    // Check staff lunch/tea break
    if (checkIntervalOverlap(slotStartMin, slotEndMin, breakStartMin, breakEndMin, false)) {
      return {
        timeSlot: slot.time,
        isAvailable: false,
        reasonIfUnavailable: 'Sanitization Buffer',
      };
    }

    // Check against existing appointments
    for (const apt of specialistAppointmentsOnDate) {
      const aptStartMin = timeStringToMinutes(apt.overallStartTime);
      const aptEndMin = timeStringToMinutes(apt.overallEndTime);

      if (checkIntervalOverlap(slotStartMin, slotEndMin, aptStartMin, aptEndMin, true)) {
        return {
          timeSlot: slot.time,
          isAvailable: false,
          reasonIfUnavailable: 'Already Booked',
          conflictingAppointmentId: apt.id,
          conflictingCustomerName: apt.customerName,
        };
      }
    }

    return {
      timeSlot: slot.time,
      isAvailable: true,
    };
  });
}

/**
 * Validates a proposed appointment rescheduling request.
 */
export function validateRescheduleRequest(
  appointment: AppointmentDetailed,
  specialist: StaffMemberDetailed,
  newDate: string,
  newTimeSlot: string,
  existingAppointments: AppointmentDetailed[],
  approvedLeaves: LeaveRequest[]
): {
  canReschedule: boolean;
  errorMessage?: string;
  newEndTime?: string;
} {
  const duration = Number(appointment.totalDurationMinutes) || 60;
  const newStartMin = timeStringToMinutes(newTimeSlot);
  const newEndMin = newStartMin + duration;
  const newEndTime = minutesToTimeString(newEndMin);

  // Date must be today or future
  const todayStr = new Date().toISOString().split('T')[0];
  if (newDate < todayStr) {
    return {
      canReschedule: false,
      errorMessage: 'Cannot reschedule appointments to a past date.',
    };
  }

  // Check specialist availability for the new slot
  const availability = evaluateSpecialistSlotsAvailability(
    specialist,
    newDate,
    duration,
    existingAppointments.filter((a) => a.id !== appointment.id), // exclude current appointment
    approvedLeaves
  );

  const matchedSlot = availability.find((s) => s.timeSlot === newTimeSlot);
  if (!matchedSlot || !matchedSlot.isAvailable) {
    const reason = matchedSlot?.reasonIfUnavailable || 'Time slot is currently unavailable';
    return {
      canReschedule: false,
      errorMessage: `${specialist.name} is unavailable at ${newTimeSlot} on ${newDate} (${reason}). Please select another slot.`,
    };
  }

  return {
    canReschedule: true,
    newEndTime,
  };
}

export function findAvailableChairsOrSuites(
  branchId?: string,
  category?: string,
  date?: string,
  timeSlot?: string
) {
  return [
    { roomId: 'room-1', suiteId: 'suite-1', roomName: 'Master Styling Station #1', chairOrBedNumber: 1 },
    { roomId: 'room-2', suiteId: 'suite-2', roomName: 'Clinical Dermal Suite #2', chairOrBedNumber: 2 },
  ];
}
