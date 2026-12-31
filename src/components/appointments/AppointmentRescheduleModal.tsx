import React, { useState, useMemo } from 'react';
import { AppointmentDetailed, ReschedulingAuditRecord } from '../../types/appointment';
import { StaffMemberDetailed } from '../../types/staff';
import { LeaveRequest } from '../../types';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import {
  evaluateSpecialistSlotsAvailability,
  validateRescheduleRequest,
} from '../../utils/schedulingEngine';
import { formatHumanDate } from '../../utils/formatters';
import { Calendar, Clock, AlertTriangle, CheckCircle2 } from 'lucide-react';

export interface AppointmentRescheduleModalProps {
  isOpen: boolean;
  onClose: () => void;
  appointment: AppointmentDetailed | null;
  specialist: StaffMemberDetailed | null;
  existingAppointments: AppointmentDetailed[];
  approvedLeaves: LeaveRequest[];
  onConfirmReschedule: (
    appointmentId: string,
    newDate: string,
    newTimeSlot: string,
    newEndTime: string,
    reason: string
  ) => void;
}

export const AppointmentRescheduleModal: React.FC<AppointmentRescheduleModalProps> = ({
  isOpen,
  onClose,
  appointment,
  specialist,
  existingAppointments,
  approvedLeaves,
  onConfirmReschedule,
}) => {
  const tomorrowStr = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  }, []);

  const [targetDate, setTargetDate] = useState<string>(tomorrowStr);
  const [selectedSlot, setSelectedSlot] = useState<string>('');
  const [rescheduleReason, setRescheduleReason] = useState<string>('Client Requested Schedule Shift');
  const [errorMessage, setErrorMessage] = useState<string>('');

  if (!isOpen || !appointment || !specialist) return null;

  // Compute available slots on the selected targetDate
  const availableSlots = useMemo(() => {
    return evaluateSpecialistSlotsAvailability(
      specialist,
      targetDate,
      Number(appointment.totalDurationMinutes) || 60,
      existingAppointments.filter((a) => a.id !== appointment.id),
      approvedLeaves
    );
  }, [specialist, targetDate, appointment, existingAppointments, approvedLeaves]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!selectedSlot) {
      setErrorMessage('Please select an available time-slot.');
      return;
    }

    const validation = validateRescheduleRequest(
      appointment,
      specialist,
      targetDate,
      selectedSlot,
      existingAppointments,
      approvedLeaves
    );

    if (!validation.canReschedule) {
      setErrorMessage(validation.errorMessage || 'Unable to reschedule to this slot.');
      return;
    }

    onConfirmReschedule(
      appointment.id,
      targetDate,
      selectedSlot,
      validation.newEndTime || '',
      rescheduleReason
    );
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="md"
      title="Reschedule Appointment Session"
      subtitle={`Reference: ${appointment.bookingReferenceNumber} • Guest: ${appointment.customerName}`}
    >
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        {/* Current Schedule Summary */}
        <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200/80 space-y-1">
          <span className="text-[10px] uppercase font-bold text-amber-800">Current Reserved Slot</span>
          <div className="flex items-center justify-between text-amber-950 font-bold">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-amber-700" />
              <span>{formatHumanDate(appointment.appointmentDate)} ({appointment.appointmentDate})</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-amber-700" />
              <span>{appointment.overallStartTime} - {appointment.overallEndTime}</span>
            </div>
          </div>
          <p className="text-[11px] text-amber-800">
            Specialist: <strong>{specialist.name}</strong> • Duration: {appointment.totalDurationMinutes} mins
          </p>
        </div>

        {/* Target Date Picker */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
            Select New Target Date <span className="text-rose-500">*</span>
          </label>
          <input
            type="date"
            min={new Date().toISOString().split('T')[0]}
            value={targetDate}
            onChange={(e) => {
              setTargetDate(e.target.value);
              setSelectedSlot('');
              setErrorMessage('');
            }}
            className="w-full text-xs text-stone-900 bg-white border border-[#E8DFC8] rounded-xl py-2.5 px-3.5 outline-none focus:border-[#8C2D4A] focus:ring-2 focus:ring-[#8C2D4A]/10 transition-all"
            required
          />
        </div>

        {/* Target Time Slot Grid */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
            Select Specialist Available Slot ({specialist.name}) <span className="text-rose-500">*</span>
          </label>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 max-h-48 overflow-y-auto p-1">
            {availableSlots.map((slot) => {
              const isSelected = selectedSlot === slot.timeSlot;
              return (
                <button
                  key={slot.timeSlot}
                  type="button"
                  disabled={!slot.isAvailable}
                  onClick={() => {
                    setSelectedSlot(slot.timeSlot);
                    setErrorMessage('');
                  }}
                  className={`p-2 rounded-xl text-center text-xs font-mono font-bold transition-all ${
                    !slot.isAvailable
                      ? 'bg-stone-100 text-stone-400 border border-stone-200/50 cursor-not-allowed line-through'
                      : isSelected
                      ? 'bg-[#8C2D4A] text-white shadow-xs border border-[#8C2D4A]'
                      : 'bg-white text-stone-800 border border-[#E8DFC8] hover:border-[#8C2D4A] hover:bg-[#FAF7F2] cursor-pointer'
                  }`}
                  title={slot.reasonIfUnavailable || 'Available'}
                >
                  {slot.timeSlot}
                </button>
              );
            })}
          </div>
        </div>

        {/* Reschedule Reason */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
            Reason for Rescheduling <span className="text-rose-500">*</span>
          </label>
          <select
            value={rescheduleReason}
            onChange={(e) => setRescheduleReason(e.target.value)}
            className="w-full text-xs text-stone-900 bg-white border border-[#E8DFC8] rounded-xl py-2.5 px-3.5 outline-none cursor-pointer"
          >
            <option value="Client Requested Schedule Shift">Client Requested Schedule Shift</option>
            <option value="Client Running Late in Transit">Client Running Late in Transit</option>
            <option value="Specialist Clinical Availability Reassignment">Specialist Clinical Availability Reassignment</option>
            <option value="Facility Suite Technical Sanitization">Facility Suite Technical Sanitization</option>
            <option value="Other">Other Operational Adjustment</option>
          </select>
        </div>

        {/* Error Notice */}
        {errorMessage && (
          <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-700 text-xs flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        <div className="pt-4 border-t border-[#F3EDE2] flex items-center justify-end gap-2">
          <Button type="button" variant="outline" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" size="sm">
            Confirm Reschedule
          </Button>
        </div>
      </form>
    </Modal>
  );
};
