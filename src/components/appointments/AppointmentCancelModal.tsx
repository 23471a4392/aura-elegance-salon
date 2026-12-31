import React, { useState } from 'react';
import { AppointmentDetailed, CancellationAuditRecord } from '../../types/appointment';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { formatINR } from '../../utils/formatters';
import { AlertTriangle, Info } from 'lucide-react';

export interface AppointmentCancelModalProps {
  isOpen: boolean;
  onClose: () => void;
  appointment: AppointmentDetailed | null;
  onConfirmCancel: (
    appointmentId: string,
    reasonCategory: CancellationAuditRecord['reasonCategory'],
    detailedReason: string
  ) => void;
}

export const AppointmentCancelModal: React.FC<AppointmentCancelModalProps> = ({
  isOpen,
  onClose,
  appointment,
  onConfirmCancel,
}) => {
  const [reasonCategory, setReasonCategory] = useState<CancellationAuditRecord['reasonCategory']>('Client Schedule Conflict');
  const [detailedReason, setDetailedReason] = useState('');

  if (!isOpen || !appointment) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onConfirmCancel(appointment.id, reasonCategory, detailedReason);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="md"
      title="Cancel Salon Booking"
      subtitle={`Reference: ${appointment.bookingReferenceNumber} • ${appointment.customerName}`}
    >
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 space-y-1">
          <div className="flex items-center gap-2 font-bold">
            <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
            <span>Are you sure you wish to cancel this appointment?</span>
          </div>
          <p className="text-[11px] leading-relaxed">
            Treatment scheduled for <strong>{appointment.appointmentDate}</strong> at <strong>{appointment.overallStartTime}</strong> with specialist <strong>{appointment.primarySpecialistName}</strong>. Total value: {formatINR(appointment.finalEstimatedTotal)}.
          </p>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
            Cancellation Reason Category <span className="text-rose-500">*</span>
          </label>
          <select
            value={reasonCategory}
            onChange={(e) => setReasonCategory(e.target.value as any)}
            className="w-full text-xs text-stone-900 bg-white border border-[#E8DFC8] rounded-xl py-2.5 px-3.5 outline-none cursor-pointer"
            required
          >
            <option value="Client Schedule Conflict">Client Schedule Conflict</option>
            <option value="Health / Illness">Health / Illness</option>
            <option value="Specialist Emergency Leave">Specialist Emergency Leave</option>
            <option value="Bad Weather / Transit Delay">Bad Weather / Transit Delay</option>
            <option value="Salon Technical Maintenance">Salon Technical Maintenance</option>
            <option value="Duplicate Booking">Duplicate Booking</option>
            <option value="Other">Other Reason</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
            Additional Notes & Cancellation Context
          </label>
          <textarea
            rows={3}
            value={detailedReason}
            onChange={(e) => setDetailedReason(e.target.value)}
            placeholder="Please enter details regarding this cancellation..."
            className="w-full text-xs text-stone-900 bg-white border border-[#E8DFC8] rounded-xl p-3 outline-none focus:border-[#8C2D4A] focus:ring-2 focus:ring-[#8C2D4A]/10 transition-all"
          />
        </div>

        <div className="p-3 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] text-[11px] text-stone-600 flex items-start gap-2">
          <Info className="w-4 h-4 text-[#8C2D4A] shrink-0 mt-0.5" />
          <span>
            Upon cancellation, the reserved stylist slot will immediately be made available for waiting guests. An SMS confirmation will be sent to the client.
          </span>
        </div>

        <div className="pt-4 border-t border-[#F3EDE2] flex items-center justify-end gap-2">
          <Button type="button" variant="outline" size="sm" onClick={onClose}>
            Keep Booking
          </Button>
          <Button type="submit" variant="danger" size="sm">
            Confirm Cancellation
          </Button>
        </div>
      </form>
    </Modal>
  );
};
