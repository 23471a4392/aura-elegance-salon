import React from 'react';
import { AppointmentDetailed } from '../../types/appointment';
import { Modal } from '../ui/Modal';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { formatINR, formatHumanDate, getStatusBadgeTheme, maskPhoneNumber } from '../../utils/formatters';
import {
  Calendar,
  Clock,
  User,
  Phone,
  MapPin,
  Sparkles,
  Scissors,
  Receipt,
  FileText,
  AlertTriangle,
  CheckCircle2,
  Edit,
  XCircle,
  Home,
} from 'lucide-react';

export interface AppointmentDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  appointment: AppointmentDetailed | null;
  onRescheduleClick?: (appointment: AppointmentDetailed) => void;
  onCancelClick?: (appointment: AppointmentDetailed) => void;
  onCheckInClick?: (appointment: AppointmentDetailed) => void;
  onStartServiceClick?: (appointment: AppointmentDetailed) => void;
  onCompleteServiceClick?: (appointment: AppointmentDetailed) => void;
  onGenerateBillClick?: (appointment: AppointmentDetailed) => void;
}

export const AppointmentDetailModal: React.FC<AppointmentDetailModalProps> = ({
  isOpen,
  onClose,
  appointment,
  onRescheduleClick,
  onCancelClick,
  onCheckInClick,
  onStartServiceClick,
  onCompleteServiceClick,
  onGenerateBillClick,
}) => {
  if (!isOpen || !appointment) return null;

  const theme = getStatusBadgeTheme(appointment.status);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="lg"
      title={
        <div className="flex items-center justify-between gap-3 w-full pr-4">
          <div>
            <span className="font-mono text-xs font-bold text-[#8C2D4A] block">
              {appointment.bookingReferenceNumber}
            </span>
            <h3 className="font-serif font-bold text-xl text-stone-900 mt-0.5">
              Appointment Session Details
            </h3>
          </div>
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${theme.bg} ${theme.text} ${theme.border}`}
          >
            <span className={`w-2 h-2 rounded-full ${theme.dot}`} />
            <span>{appointment.status.replace(/_/g, ' ')}</span>
          </span>
        </div>
      }
      footer={
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center gap-2">
            {onCancelClick &&
              appointment.status !== 'service_completed' &&
              appointment.status !== 'billed' &&
              appointment.status !== 'cancelled_by_customer' &&
              appointment.status !== 'cancelled_by_salon' && (
                <Button
                  variant="outline"
                  size="sm"
                  leftIcon={<XCircle className="w-4 h-4 text-rose-600" />}
                  onClick={() => {
                    onClose();
                    onCancelClick(appointment);
                  }}
                >
                  Cancel Booking
                </Button>
              )}

            {onRescheduleClick &&
              appointment.status !== 'service_completed' &&
              appointment.status !== 'billed' &&
              appointment.status !== 'cancelled_by_customer' &&
              appointment.status !== 'cancelled_by_salon' && (
                <Button
                  variant="outline"
                  size="sm"
                  leftIcon={<Edit className="w-4 h-4" />}
                  onClick={() => {
                    onClose();
                    onRescheduleClick(appointment);
                  }}
                >
                  Reschedule
                </Button>
              )}
          </div>

          <div className="flex items-center gap-2">
            {onCheckInClick && appointment.status === 'confirmed' && (
              <Button
                variant="primary"
                size="sm"
                onClick={() => onCheckInClick(appointment)}
              >
                Guest Checked In
              </Button>
            )}

            {onStartServiceClick && appointment.status === 'customer_checked_in' && (
              <Button
                variant="primary"
                size="sm"
                onClick={() => onStartServiceClick(appointment)}
              >
                Begin Treatment
              </Button>
            )}

            {onCompleteServiceClick && appointment.status === 'service_in_progress' && (
              <Button
                variant="primary"
                size="sm"
                onClick={() => onCompleteServiceClick(appointment)}
              >
                Complete Session
              </Button>
            )}

            {onGenerateBillClick &&
              (appointment.status === 'service_completed' || appointment.status === 'customer_checked_in') && (
                <Button
                  variant="gold"
                  size="sm"
                  leftIcon={<Receipt className="w-4 h-4" />}
                  onClick={() => {
                    onClose();
                    onGenerateBillClick(appointment);
                  }}
                >
                  Generate POS Invoice
                </Button>
              )}
          </div>
        </div>
      }
    >
      <div className="space-y-6 text-xs">
        {/* Core Schedule & Branch Info Banner */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
              Schedule & Location
            </span>
            <div className="space-y-1.5 pt-1">
              <div className="flex items-center gap-2 text-stone-800 font-bold">
                <Calendar className="w-4 h-4 text-[#8C2D4A]" />
                <span>{formatHumanDate(appointment.appointmentDate)} ({appointment.appointmentDate})</span>
              </div>
              <div className="flex items-center gap-2 text-stone-700 font-mono">
                <Clock className="w-4 h-4 text-stone-400" />
                <span>
                  {appointment.overallStartTime} - {appointment.overallEndTime} ({appointment.totalDurationMinutes} mins)
                </span>
              </div>
              <div className="flex items-start gap-2 text-stone-600">
                <MapPin className="w-4 h-4 text-stone-400 shrink-0 mt-0.5" />
                <span>{appointment.branchName} ({appointment.branchAddress})</span>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
              Guest Profile & Allocation
            </span>
            <div className="space-y-1.5 pt-1">
              <div className="flex items-center justify-between">
                <div className="font-bold text-stone-900 text-sm">{appointment.customerName}</div>
                {appointment.customerMembershipTier && (
                  <Badge variant="gold" size="xs">{appointment.customerMembershipTier}</Badge>
                )}
              </div>
              <div className="flex items-center gap-2 text-stone-600 font-mono">
                <Phone className="w-3.5 h-3.5 text-stone-400" />
                <span>{appointment.customerPhone}</span>
              </div>
              <div className="text-stone-600">
                Lead Specialist: <strong>{appointment.primarySpecialistName}</strong>
              </div>
              {appointment.suiteAllocation && (
                <div className="text-stone-600">
                  Suite: <strong>{appointment.suiteAllocation.roomName}</strong> (Chair #{appointment.suiteAllocation.chairOrBedNumber})
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Treatment Items Breakdown */}
        <div className="space-y-2.5">
          <h4 className="font-serif font-bold text-sm text-stone-900">Scheduled Treatment Items</h4>
          <div className="rounded-2xl border border-[#E8DFC8] overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#FAF7F2] border-b border-[#E8DFC8] text-[11px] font-bold text-stone-600 uppercase tracking-wider">
                  <th className="p-3">Treatment Name</th>
                  <th className="p-3 text-center">Duration</th>
                  <th className="p-3">Assigned Specialist</th>
                  <th className="p-3 text-right">Price (₹)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3EDE2]">
                {appointment.serviceItems?.map((item, idx) => (
                  <tr key={idx} className="hover:bg-stone-50/60">
                    <td className="p-3 font-bold text-stone-900">
                      {item.serviceName}
                      {item.category && (
                        <span className="block text-[10px] font-normal text-stone-400">
                          Category: {item.category}
                        </span>
                      )}
                    </td>
                    <td className="p-3 text-center font-mono">{item.durationMinutes} mins</td>
                    <td className="p-3 text-stone-700">{item.assignedSpecialistName}</td>
                    <td className="p-3 text-right font-bold text-stone-900 font-mono">
                      {formatINR(item.price)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pricing Total Summary */}
          <div className="flex justify-end pt-2">
            <div className="w-64 space-y-1.5 p-3 rounded-xl bg-stone-50 border border-stone-200 text-xs">
              <div className="flex justify-between text-stone-600">
                <span>Services Subtotal:</span>
                <span>{formatINR(appointment.totalServicePrice)}</span>
              </div>
              <div className="flex justify-between text-stone-600">
                <span>Estimated GST (18%):</span>
                <span>{formatINR(appointment.estimatedTaxAmount)}</span>
              </div>
              <div className="flex justify-between font-bold text-stone-900 pt-1.5 border-t border-stone-200">
                <span>Final Estimated Total:</span>
                <span className="text-[#8C2D4A] font-serif text-sm">
                  {formatINR(appointment.finalEstimatedTotal)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Rescheduling History Audit */}
        {appointment.reschedulingHistory && appointment.reschedulingHistory.length > 0 && (
          <div className="space-y-2 pt-2 border-t border-stone-100">
            <h4 className="font-serif font-bold text-sm text-stone-900">Rescheduling Audit Trail</h4>
            <div className="space-y-1.5">
              {appointment.reschedulingHistory.map((resched) => (
                <div
                  key={resched.id}
                  className="p-3 rounded-xl bg-amber-50/60 border border-amber-200/70 text-[11px] text-amber-900 flex items-start justify-between"
                >
                  <div>
                    <strong>Rescheduled by {resched.rescheduledByName} ({resched.rescheduledBy})</strong>
                    <p className="text-stone-600 mt-0.5">
                      Shifted from <strong>{resched.previousDate} ({resched.previousTimeSlot})</strong> to{' '}
                      <strong>{resched.newDate} ({resched.newTimeSlot})</strong>
                    </p>
                    <p className="text-stone-500 italic mt-0.5">Reason: "{resched.reason}"</p>
                  </div>
                  <span className="text-stone-400 font-mono">{formatHumanDate(resched.rescheduledAt)}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Cancellation Audit Record */}
        {appointment.cancellationRecord && (
          <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-900 space-y-1">
            <div className="flex items-center gap-2 font-bold">
              <AlertTriangle className="w-4 h-4 text-rose-600" />
              <span>Cancelled: {appointment.cancellationRecord.reasonCategory}</span>
            </div>
            <p className="text-[11px] text-rose-700">
              Cancelled by <strong>{appointment.cancellationRecord.cancelledByName}</strong> on {formatHumanDate(appointment.cancellationRecord.cancelledAt)}.
            </p>
            {appointment.cancellationRecord.detailedReason && (
              <p className="text-[11px] text-rose-600 italic">
                "{appointment.cancellationRecord.detailedReason}"
              </p>
            )}
          </div>
        )}
      </div>
    </Modal>
  );
};
