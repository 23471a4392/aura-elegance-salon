import React, { useState, useMemo } from 'react';
import { AppointmentDetailed } from '../../types/appointment';
import { StaffMemberDetailed } from '../../types/staff';
import { generateDayTimeSlots, timeStringToMinutes } from '../../utils/schedulingEngine';
import { formatINR, formatHumanDate, getStatusBadgeTheme } from '../../utils/formatters';
import { ChevronLeft, ChevronRight, Calendar, Clock, Plus, User, MapPin, Sparkles } from 'lucide-react';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';

export interface AppointmentCalendarViewProps {
  appointments: AppointmentDetailed[];
  specialists: StaffMemberDetailed[];
  selectedDate: string; // YYYY-MM-DD
  onDateChange: (date: string) => void;
  onSelectAppointment: (appointment: AppointmentDetailed) => void;
  onNewBookingAtSlot?: (specialistId: string, timeSlot: string, date: string) => void;
  branchName?: string;
}

export const AppointmentCalendarView: React.FC<AppointmentCalendarViewProps> = ({
  appointments,
  specialists,
  selectedDate,
  onDateChange,
  onSelectAppointment,
  onNewBookingAtSlot,
  branchName = 'Indiranagar 100ft Flagship',
}) => {
  const [activeSpecialistFilter, setActiveSpecialistFilter] = useState<string>('all');

  const timeSlots = useMemo(() => generateDayTimeSlots(30), []);

  const handlePrevDay = () => {
    const d = new Date(selectedDate);
    d.setDate(d.getDate() - 1);
    onDateChange(d.toISOString().split('T')[0]);
  };

  const handleNextDay = () => {
    const d = new Date(selectedDate);
    d.setDate(d.getDate() + 1);
    onDateChange(d.toISOString().split('T')[0]);
  };

  const handleToday = () => {
    onDateChange(new Date().toISOString().split('T')[0]);
  };

  const displayedSpecialists = useMemo(() => {
    const beauticiansOnly = specialists.filter((s) => s.role === 'beautician');
    if (activeSpecialistFilter === 'all') return beauticiansOnly;
    return beauticiansOnly.filter((s) => s.id === activeSpecialistFilter);
  }, [specialists, activeSpecialistFilter]);

  // Appointments on selectedDate
  const dayAppointments = useMemo(() => {
    return appointments.filter(
      (a) =>
        a.appointmentDate === selectedDate &&
        a.status !== 'cancelled_by_customer' &&
        a.status !== 'cancelled_by_salon'
    );
  }, [appointments, selectedDate]);

  return (
    <div className="space-y-4 bg-white rounded-2xl border border-[#E8DFC8] p-4 shadow-xs">
      {/* Calendar Header Controls */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 pb-4 border-b border-[#F3EDE2]">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 bg-[#FAF7F2] p-1 rounded-xl border border-[#E8DFC8]">
            <button
              onClick={handlePrevDay}
              className="p-1.5 hover:bg-white rounded-lg text-stone-600 transition-colors cursor-pointer"
              title="Previous Day"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <Button variant="ghost" size="xs" onClick={handleToday}>
              Today
            </Button>
            <button
              onClick={handleNextDay}
              className="p-1.5 hover:bg-white rounded-lg text-stone-600 transition-colors cursor-pointer"
              title="Next Day"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div>
            <h3 className="font-serif font-bold text-lg text-stone-900 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#8C2D4A]" />
              {new Date(selectedDate).toLocaleDateString('en-US', {
                weekday: 'long',
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })}
            </h3>
            <p className="text-[11px] text-stone-500">
              Branch: <strong>{branchName}</strong> • {dayAppointments.length} Booked Treatments Today
            </p>
          </div>
        </div>

        {/* Specialist Lane Filter */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs text-stone-500 font-semibold">Specialist Lane:</span>
          <select
            value={activeSpecialistFilter}
            onChange={(e) => setActiveSpecialistFilter(e.target.value)}
            className="text-xs bg-white border border-[#E8DFC8] rounded-xl px-3 py-1.5 text-stone-800 outline-none cursor-pointer"
          >
            <option value="all">All Specialists ({specialists.filter((s) => s.role === 'beautician').length})</option>
            {specialists
              .filter((s) => s.role === 'beautician')
              .map((spec) => (
                <option key={spec.id} value={spec.id}>
                  {spec.name} ({spec.specialization})
                </option>
              ))}
          </select>
        </div>
      </div>

      {/* Grid: Time Slots vs Specialist Lanes */}
      <div className="overflow-x-auto">
        <div className="min-w-[750px]">
          {/* Header Row: Specialists */}
          <div
            className="grid border-b border-[#E8DFC8] bg-[#FAF7F2] py-3 text-xs font-bold text-stone-700 uppercase tracking-wider"
            style={{
              gridTemplateColumns: `80px repeat(${displayedSpecialists.length}, minmax(180px, 1fr))`,
            }}
          >
            <div className="text-center text-stone-400">Time</div>
            {displayedSpecialists.map((spec) => (
              <div key={spec.id} className="px-3 flex items-center gap-2">
                <img
                  src={spec.avatarUrl || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&auto=format&fit=crop&q=80'}
                  alt={spec.name}
                  className="w-6 h-6 rounded-full object-cover border border-[#E8DFC8]"
                />
                <div className="truncate">
                  <span className="block font-bold text-stone-900">{spec.name}</span>
                  <span className="block text-[9px] text-stone-400 font-normal">{spec.specialization}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Time Rows */}
          <div className="divide-y divide-[#F3EDE2]">
            {timeSlots.map((slot) => {
              const slotMin = timeStringToMinutes(slot.time);

              return (
                <div
                  key={slot.time}
                  className="grid py-1.5 items-center hover:bg-stone-50/40 transition-colors"
                  style={{
                    gridTemplateColumns: `80px repeat(${displayedSpecialists.length}, minmax(180px, 1fr))`,
                  }}
                >
                  {/* Slot Timestamp */}
                  <div className="text-center font-mono text-[11px] text-stone-400 font-semibold">
                    {slot.time}
                  </div>

                  {/* Specialist Cells */}
                  {displayedSpecialists.map((spec) => {
                    // Check if an appointment starts at or spans this time slot
                    const matchedApt = dayAppointments.find((a) => {
                      if (a.primarySpecialistId !== spec.id) return false;
                      const aptStartMin = timeStringToMinutes(a.overallStartTime);
                      const aptEndMin = timeStringToMinutes(a.overallEndTime);
                      return slotMin >= aptStartMin && slotMin < aptEndMin;
                    });

                    const isStartOfAppointment =
                      matchedApt && timeStringToMinutes(matchedApt.overallStartTime) === slotMin;

                    if (matchedApt) {
                      if (!isStartOfAppointment) {
                        // Continuation of an existing multi-slot session
                        return (
                          <div
                            key={spec.id}
                            onClick={() => onSelectAppointment(matchedApt)}
                            className="mx-1 h-full min-h-[32px] bg-[#8C2D4A]/10 border-l-4 border-[#8C2D4A] rounded-r-lg px-2 flex items-center text-[10px] text-stone-500 italic cursor-pointer"
                          >
                            <span>Session in progress ({matchedApt.customerName})</span>
                          </div>
                        );
                      }

                      const theme = getStatusBadgeTheme(matchedApt.status);

                      return (
                        <div
                          key={spec.id}
                          onClick={() => onSelectAppointment(matchedApt)}
                          className={`mx-1 p-2 rounded-xl border ${theme.border} ${theme.bg} cursor-pointer hover:shadow-sm transition-all space-y-1`}
                        >
                          <div className="flex items-center justify-between gap-1">
                            <span className="font-bold text-xs text-stone-900 truncate">
                              {matchedApt.customerName}
                            </span>
                            <span className={`text-[9px] uppercase font-bold px-1.5 py-0.2 rounded ${theme.text}`}>
                              {matchedApt.status.replace(/_/g, ' ')}
                            </span>
                          </div>
                          <div className="text-[10px] text-stone-600 truncate">
                            {matchedApt.serviceItems?.[0]?.serviceName || 'Custom Service'}
                          </div>
                          <div className="flex justify-between items-center text-[9px] text-stone-500 font-mono">
                            <span>
                              {matchedApt.overallStartTime} - {matchedApt.overallEndTime}
                            </span>
                            <span className="font-bold text-[#8C2D4A]">
                              {formatINR(matchedApt.finalEstimatedTotal)}
                            </span>
                          </div>
                        </div>
                      );
                    }

                    // Empty Slot: Clickable to add new booking
                    return (
                      <div
                        key={spec.id}
                        onClick={() => onNewBookingAtSlot?.(spec.id, slot.time, selectedDate)}
                        className="mx-1 min-h-[32px] rounded-lg border border-transparent hover:border-dashed hover:border-[#8C2D4A]/40 hover:bg-[#FAF7F2] transition-all flex items-center justify-center text-[10px] text-stone-300 hover:text-[#8C2D4A] cursor-pointer group"
                      >
                        <span className="hidden group-hover:inline-flex items-center gap-1 font-bold">
                          <Plus className="w-3 h-3" /> Book {slot.time}
                        </span>
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
