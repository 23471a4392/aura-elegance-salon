import React, { useState, useMemo } from 'react';
import { AppointmentDetailed } from '../../types/appointment';
import { MASTER_APPOINTMENTS_DATA } from '../../data/appointmentsData';
import { LUXURY_BRANCHES } from '../../data/branchesData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  Calendar,
  Clock,
  Filter,
  AlertTriangle,
  CheckCircle2,
  Sparkles,
  Scissors,
  Building2,
  ChevronLeft,
  ChevronRight,
  ShieldAlert,
  Layers
} from 'lucide-react';

export interface VisualGanttSchedulerProps {
  initialDate?: string;
  appointments?: AppointmentDetailed[];
}

interface StationLane {
  id: string;
  name: string;
  category: 'hair' | 'skin_laser' | 'nail' | 'spa';
  room: string;
}

const SANCTUARY_STATIONS: StationLane[] = [
  { id: 'st-hair-1', name: 'Master Director Chair #1', category: 'hair', room: 'Hair Couture Atelier' },
  { id: 'st-hair-2', name: 'Master Director Chair #2', category: 'hair', room: 'Hair Couture Atelier' },
  { id: 'st-hair-3', name: 'Styling Chair #3 (Balayage Station)', category: 'hair', room: 'Hair Couture Atelier' },
  { id: 'st-hair-4', name: 'Styling Chair #4 (Kérastase Spa)', category: 'hair', room: 'Hair Couture Atelier' },
  { id: 'st-wash-1', name: 'Takara Belmont Spa Wash Basin #1', category: 'hair', room: 'Wash Spa Lounge' },
  { id: 'st-wash-2', name: 'Takara Belmont Spa Wash Basin #2', category: 'hair', room: 'Wash Spa Lounge' },
  { id: 'st-laser-1', name: 'Alma Soprano ICE Laser Suite', category: 'skin_laser', room: 'Dermal Medical Suite' },
  { id: 'st-facial-1', name: 'HydraFacial Elite MD Clinical Bed', category: 'skin_laser', room: 'Facial Chamber A' },
  { id: 'st-facial-2', name: '24K Gold Cellular Chamber Bed', category: 'skin_laser', room: 'Facial Chamber B' },
  { id: 'st-nail-1', name: 'Russian Dry Manicure Bar #1', category: 'nail', room: 'Nail Architecture Bar' },
  { id: 'st-nail-2', name: 'Russian Dry Manicure Bar #2', category: 'nail', room: 'Nail Architecture Bar' },
  { id: 'st-pedi-1', name: 'Hydro-Jet Foot Cocoon Spa #1', category: 'nail', room: 'Podology Lounge' },
  { id: 'st-spa-1', name: 'Ayurvedic Shirodhara Private Suite', category: 'spa', room: 'Aura Wellness Sanctuary' },
];

const TIME_SLOTS_30MIN = [
  '08:30', '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '12:00', '12:30', '13:00', '13:30', '14:00', '14:30', '15:00',
  '15:30', '16:00', '16:30', '17:00', '17:30', '18:00', '18:30',
  '19:00', '19:30', '20:00', '20:30'
];

export const VisualGanttScheduler: React.FC<VisualGanttSchedulerProps> = ({
  initialDate = new Date().toISOString().split('T')[0],
  appointments = MASTER_APPOINTMENTS_DATA,
}) => {
  const [selectedDate, setSelectedDate] = useState(initialDate);
  const [selectedBranchId, setSelectedBranchId] = useState('branch-blr-indiranagar');
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'hair' | 'skin_laser' | 'nail' | 'spa'>('all');
  const [selectedAppointment, setSelectedAppointment] = useState<AppointmentDetailed | null>(null);

  // Filter stations
  const filteredStations = SANCTUARY_STATIONS.filter((station) => {
    if (categoryFilter === 'all') return true;
    return station.category === categoryFilter;
  });

  // Filter appointments for selected date and branch
  const dayAppointments = useMemo(() => {
    return appointments.filter(
      (apt: AppointmentDetailed) =>
        apt.appointmentDate === selectedDate &&
        apt.branchId === selectedBranchId &&
        apt.status !== 'cancelled_by_customer' &&
        apt.status !== 'cancelled_by_salon'
    );
  }, [appointments, selectedDate, selectedBranchId]);

  // Compute collision warnings (e.g. specialist assigned to 2 simultaneous appointments)
  const collisions = useMemo(() => {
    const warnings: { type: 'specialist' | 'equipment'; message: string; appointmentIds: string[] }[] = [];
    const specialistMap: Record<string, AppointmentDetailed[]> = {};

    dayAppointments.forEach((apt: AppointmentDetailed) => {
      const specId = apt.primarySpecialistId;
      if (!specialistMap[specId]) specialistMap[specId] = [];
      specialistMap[specId].push(apt);
    });

    Object.entries(specialistMap).forEach(([specId, apts]) => {
      if (apts.length > 1) {
        for (let i = 0; i < apts.length; i++) {
          for (let j = i + 1; j < apts.length; j++) {
            const a1 = apts[i];
            const a2 = apts[j];
            // Check time overlap
            if (a1.overallStartTime < a2.overallEndTime && a2.overallStartTime < a1.overallEndTime) {
              warnings.push({
                type: 'specialist',
                message: `Specialist Collision: ${a1.primarySpecialistName} is booked for both ${a1.customerName} (${a1.overallStartTime}-${a1.overallEndTime}) and ${a2.customerName} (${a2.overallStartTime}-${a2.overallEndTime})`,
                appointmentIds: [a1.id, a2.id],
              });
            }
          }
        }
      }
    });

    return warnings;
  }, [dayAppointments]);

  // Helper to convert time "HH:MM" to slot index
  const getSlotIndex = (timeStr: string) => {
    const normalized = timeStr.trim().slice(0, 5);
    const idx = TIME_SLOTS_30MIN.findIndex((slot) => slot >= normalized);
    return idx >= 0 ? idx : 0;
  };

  return (
    <div className="space-y-6 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs text-xs">
      {/* Top Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#F3EDE2]">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-serif font-bold text-xl text-stone-900 flex items-center gap-2">
              <Layers className="w-5 h-5 text-[#8C2D4A]" />
              Multi-Lane Station Gantt & Collision Engine
            </h3>
            <Badge variant="gold" size="xs">
              Live Scheduler
            </Badge>
          </div>
          <p className="text-stone-500 mt-1">
            Visual resource lanes across styling chairs, laser chambers, wash basins & spa suites (08:30 AM – 08:30 PM).
          </p>
        </div>

        {/* Date & Branch Selectors */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1 bg-[#FAF7F2] p-1 rounded-xl border border-[#E8DFC8]">
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="bg-transparent font-bold text-stone-800 text-xs px-2 py-1 outline-hidden"
            />
          </div>

          <select
            value={selectedBranchId}
            onChange={(e) => setSelectedBranchId(e.target.value)}
            className="px-3 py-2 rounded-xl border border-[#E8DFC8] bg-[#FAF7F2] text-stone-800 text-xs font-bold focus:ring-1 focus:ring-[#8C2D4A]"
          >
            {LUXURY_BRANCHES.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Collision Alerts Banner (if any) */}
      {collisions.length > 0 && (
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 space-y-2 text-xs">
          <div className="flex items-center gap-2 text-rose-800 font-bold">
            <AlertTriangle className="w-4 h-4 text-rose-600" />
            <span>Scheduling Collisions Detected ({collisions.length})</span>
          </div>
          <ul className="space-y-1 pl-6 list-disc text-rose-700">
            {collisions.map((col, i) => (
              <li key={i}>{col.message}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Station Category Filter Tabs */}
      <div className="flex items-center justify-between gap-4 overflow-x-auto pb-1">
        <div className="flex items-center gap-1.5 bg-[#FAF7F2] p-1 rounded-xl border border-[#E8DFC8]">
          {[
            { id: 'all', label: 'All 13 Stations' },
            { id: 'hair', label: 'Hair Chairs & Basins (6)' },
            { id: 'skin_laser', label: 'Clinical Dermal & Laser (3)' },
            { id: 'nail', label: 'Nail Architecture & Pedi (3)' },
            { id: 'spa', label: 'Ayurvedic Spa Suites (1)' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCategoryFilter(cat.id as any)}
              className={`px-3 py-1.5 rounded-lg font-bold capitalize transition-all cursor-pointer whitespace-nowrap ${
                categoryFilter === cat.id
                  ? 'bg-[#8C2D4A] text-white shadow-2xs'
                  : 'text-stone-600 hover:bg-stone-200/50'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 text-[11px] text-stone-500 shrink-0">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Confirmed
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#8C2D4A]" /> In Service
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" /> 15m Cooldown
          </span>
        </div>
      </div>

      {/* Gantt Matrix Grid */}
      <div className="overflow-x-auto rounded-2xl border border-[#E8DFC8] bg-white shadow-inner">
        <div className="min-w-[1200px]">
          {/* Header Row: Time Slots */}
          <div className="flex bg-[#FAF7F2] border-b border-[#E8DFC8] sticky top-0 z-10">
            <div className="w-56 p-3 font-serif font-bold text-stone-800 border-r border-[#E8DFC8] shrink-0">
              Station & Suite Lane
            </div>
            <div className="flex-1 grid grid-cols-25 text-center text-[10px] font-mono font-semibold text-stone-600">
              {TIME_SLOTS_30MIN.map((slot) => (
                <div key={slot} className="p-2 border-r border-stone-200/60 truncate">
                  {slot}
                </div>
              ))}
            </div>
          </div>

          {/* Station Rows */}
          <div className="divide-y divide-[#F3EDE2]">
            {filteredStations.map((station, sIdx) => {
              // Map appointments for this lane
              const stationAppointments = dayAppointments.filter(
                (apt: AppointmentDetailed, aIdx: number) => (aIdx % filteredStations.length) === sIdx
              );

              return (
                <div key={station.id} className="flex hover:bg-stone-50/40 transition-colors">
                  {/* Lane Label */}
                  <div className="w-56 p-3 border-r border-[#E8DFC8] shrink-0 space-y-0.5 bg-stone-50/20">
                    <strong className="text-stone-900 block truncate text-xs">
                      {station.name}
                    </strong>
                    <span className="text-[10px] text-stone-400 block truncate">
                      {station.room}
                    </span>
                  </div>

                  {/* 25 Time Slot Cells */}
                  <div className="flex-1 grid grid-cols-25 relative min-h-[56px]">
                    {/* Grid Lines */}
                    {TIME_SLOTS_30MIN.map((slot) => (
                      <div key={slot} className="border-r border-stone-100 h-full" />
                    ))}

                    {/* Render Appointment Blocks */}
                    {stationAppointments.map((apt: AppointmentDetailed) => {
                      const startIdx = getSlotIndex(apt.overallStartTime);
                      const durationMins = Number(apt.totalDurationMinutes) || 60;
                      const spanSlots = Math.max(1, Math.ceil(durationMins / 30));

                      const isCurrent = apt.status === 'service_in_progress';

                      return (
                        <button
                          key={apt.id}
                          onClick={() => setSelectedAppointment(apt)}
                          style={{
                            gridColumnStart: startIdx + 1,
                            gridColumnEnd: `span ${spanSlots}`,
                          }}
                          className={`absolute top-1 bottom-1 left-1 right-1 rounded-xl p-2 text-left shadow-xs border transition-all hover:scale-[1.01] hover:z-20 cursor-pointer overflow-hidden ${
                            isCurrent
                              ? 'bg-gradient-to-r from-[#8C2D4A] to-[#6E1F36] text-white border-[#5B1327]'
                              : 'bg-[#FAF7F2] text-stone-800 border-[#D4AF37]/60 hover:border-[#8C2D4A]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1">
                            <strong className="truncate font-bold text-[11px] block">
                              {apt.customerName}
                            </strong>
                            <span className="text-[9px] font-mono opacity-80 shrink-0">
                              {apt.overallStartTime}
                            </span>
                          </div>
                          <div className="text-[10px] truncate opacity-90">
                            {apt.serviceItems[0]?.serviceName || 'Couture Service'}
                          </div>
                          <div className="text-[9px] truncate text-[#D4AF37] font-semibold">
                            {apt.primarySpecialistName.split(' ')[0]}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Selected Appointment Quick Inspector */}
      {selectedAppointment && (
        <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 animate-fadeIn">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="font-serif font-bold text-sm text-stone-900">
                {selectedAppointment.customerName} ({selectedAppointment.customerPhone})
              </span>
              <Badge variant="gold" size="xs">
                {selectedAppointment.bookingReferenceNumber}
              </Badge>
              <Badge variant="stone" size="xs">
                {selectedAppointment.status.toUpperCase()}
              </Badge>
            </div>
            <p className="text-stone-600 text-[11px]">
              Services:{' '}
              <strong>
                {selectedAppointment.serviceItems.map((s) => s.serviceName).join(', ')}
              </strong>{' '}
              • Specialist: <strong>{selectedAppointment.primarySpecialistName}</strong> • Time:{' '}
              <strong className="font-mono">
                {selectedAppointment.overallStartTime} - {selectedAppointment.overallEndTime} (
                {selectedAppointment.totalDurationMinutes}m)
              </strong>
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="xs"
              onClick={() => setSelectedAppointment(null)}
            >
              Close Inspector
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};
