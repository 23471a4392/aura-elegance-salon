import React from 'react';
import { AppointmentDetailed } from '../../types/appointment';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { formatINR, formatHumanDate, getStatusBadgeTheme } from '../../utils/formatters';
import { Calendar, Clock, MapPin, User, Scissors, Edit, XCircle, Star, Receipt, ArrowRight } from 'lucide-react';

export interface CustomerAppointmentHistoryProps {
  appointments: AppointmentDetailed[];
  onSelectAppointment: (appointment: AppointmentDetailed) => void;
  onRescheduleClick?: (appointment: AppointmentDetailed) => void;
  onCancelClick?: (appointment: AppointmentDetailed) => void;
  onLeaveReviewClick?: (appointment: AppointmentDetailed) => void;
  onRebookClick?: (appointment: AppointmentDetailed) => void;
}

export const CustomerAppointmentHistory: React.FC<CustomerAppointmentHistoryProps> = ({
  appointments,
  onSelectAppointment,
  onRescheduleClick,
  onCancelClick,
  onLeaveReviewClick,
  onRebookClick,
}) => {
  const upcomingAppointments = appointments.filter(
    (a) =>
      a.status === 'confirmed' ||
      a.status === 'requested' ||
      a.status === 'rescheduled' ||
      a.status === 'customer_checked_in' ||
      a.status === 'service_in_progress'
  );

  const pastAppointments = appointments.filter(
    (a) =>
      a.status === 'service_completed' ||
      a.status === 'billed' ||
      a.status === 'cancelled_by_customer' ||
      a.status === 'cancelled_by_salon' ||
      a.status === 'no_show'
  );

  return (
    <div className="space-y-6 text-xs">
      {/* Upcoming Appointments Section */}
      <div className="space-y-3">
        <h4 className="font-serif font-bold text-base text-stone-900 flex items-center gap-2">
          <Calendar className="w-4 h-4 text-[#8C2D4A]" />
          Upcoming Scheduled Appointments ({upcomingAppointments.length})
        </h4>

        {upcomingAppointments.length === 0 ? (
          <div className="p-8 text-center bg-white rounded-2xl border border-dashed border-[#E8DFC8] text-stone-400">
            No upcoming appointments scheduled.
          </div>
        ) : (
          <div className="space-y-3">
            {upcomingAppointments.map((apt) => {
              const theme = getStatusBadgeTheme(apt.status);

              return (
                <div
                  key={apt.id}
                  className="p-5 rounded-2xl bg-white border border-[#E8DFC8] hover:border-[#8C2D4A]/40 shadow-xs space-y-3"
                >
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-[#F3EDE2] pb-3">
                    <div className="space-y-0.5">
                      <span className="font-mono font-bold text-xs text-[#8C2D4A]">
                        {apt.bookingReferenceNumber}
                      </span>
                      <div className="flex items-center gap-2 text-stone-800 font-bold">
                        <Calendar className="w-3.5 h-3.5 text-[#8C2D4A]" />
                        <span>{formatHumanDate(apt.appointmentDate)}</span>
                        <span className="text-stone-400 font-normal">at</span>
                        <Clock className="w-3.5 h-3.5 text-stone-400" />
                        <span className="font-mono">{apt.overallStartTime} - {apt.overallEndTime}</span>
                      </div>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${theme.bg} ${theme.text} ${theme.border}`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${theme.dot}`} />
                      <span>{apt.status.replace(/_/g, ' ')}</span>
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-stone-600">
                    <div>
                      Branch: <strong>{apt.branchName}</strong>
                    </div>
                    <div>
                      Specialist: <strong>{apt.primarySpecialistName}</strong>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-bold text-stone-400 block">
                      Treatments Booked:
                    </span>
                    {apt.serviceItems?.map((s, i) => (
                      <div key={i} className="flex justify-between text-stone-800 text-xs">
                        <span>• {s.serviceName} ({s.durationMinutes}m)</span>
                        <strong className="font-mono">{formatINR(s.price)}</strong>
                      </div>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-[#F3EDE2] flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-stone-400 block">Estimated Total</span>
                      <strong className="font-serif text-base font-bold text-stone-900">
                        {formatINR(apt.finalEstimatedTotal)}
                      </strong>
                    </div>

                    <div className="flex items-center gap-2">
                      {onCancelClick && apt.status !== 'service_completed' && (
                        <Button
                          variant="outline"
                          size="xs"
                          leftIcon={<XCircle className="w-3.5 h-3.5 text-rose-600" />}
                          onClick={() => onCancelClick(apt)}
                        >
                          Cancel
                        </Button>
                      )}
                      {onRescheduleClick && apt.status !== 'service_completed' && (
                        <Button
                          variant="outline"
                          size="xs"
                          leftIcon={<Edit className="w-3.5 h-3.5 text-[#8C2D4A]" />}
                          onClick={() => onRescheduleClick(apt)}
                        >
                          Reschedule
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Past Appointments History */}
      <div className="space-y-3 pt-4 border-t border-[#F3EDE2]">
        <h4 className="font-serif font-bold text-base text-stone-900">
          Past Treatment Visits ({pastAppointments.length})
        </h4>

        <div className="space-y-3">
          {pastAppointments.map((apt) => (
            <div
              key={apt.id}
              className="p-4 rounded-2xl bg-white border border-[#E8DFC8] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <strong className="text-stone-900 text-xs">
                    {formatHumanDate(apt.appointmentDate)}
                  </strong>
                  <span className="text-stone-400">@ {apt.branchName}</span>
                </div>
                <div className="text-stone-600">
                  {apt.serviceItems?.map((s) => s.serviceName).join(', ')}
                </div>
                <div className="text-[10px] text-stone-400">
                  Total Paid: <strong className="text-stone-900">{formatINR(apt.finalEstimatedTotal)}</strong> • Specialist: {apt.primarySpecialistName}
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {onLeaveReviewClick && apt.status === 'service_completed' && (
                  <Button
                    variant="outline"
                    size="xs"
                    leftIcon={<Star className="w-3 h-3 text-amber-500" />}
                    onClick={() => onLeaveReviewClick(apt)}
                  >
                    Review
                  </Button>
                )}
                {onRebookClick && (
                  <Button
                    variant="primary"
                    size="xs"
                    onClick={() => onRebookClick(apt)}
                  >
                    Rebook
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
