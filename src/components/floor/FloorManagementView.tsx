import React, { useState } from 'react';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { formatINR } from '../../utils/formatters';
import { Scissors, Sparkles, Clock, ShieldAlert, CheckCircle2, User, RefreshCw } from 'lucide-react';

export type StationOccupancyStatus = 'available' | 'occupied' | 'cleaning_turnover' | 'reserved';

export interface StylingStationInfo {
  id: string;
  stationNumber: number;
  stationName: string;
  zone: 'Main Hair Floor' | 'Hair Wash Spa' | 'Private Clinical Suite' | 'Nail Lounge';
  status: StationOccupancyStatus;
  currentGuestName?: string;
  currentSpecialistName?: string;
  currentTreatmentName?: string;
  sessionStartedAt?: string;
  sessionDurationMinutes?: number;
  minutesRemaining?: number;
}

export const FloorManagementView: React.FC = () => {
  const [stations, setStations] = useState<StylingStationInfo[]>([
    {
      id: 'st-01',
      stationNumber: 1,
      stationName: 'Master Director Station #1',
      zone: 'Main Hair Floor',
      status: 'occupied',
      currentGuestName: 'Ananya Deshmukh',
      currentSpecialistName: 'Kavita Nair',
      currentTreatmentName: 'Kérastase Caviar Ritual',
      sessionStartedAt: '11:00',
      sessionDurationMinutes: 75,
      minutesRemaining: 25,
    },
    {
      id: 'st-02',
      stationNumber: 2,
      stationName: 'Haute Coiffure Station #2',
      zone: 'Main Hair Floor',
      status: 'available',
    },
    {
      id: 'st-03',
      stationNumber: 3,
      stationName: 'Haute Coiffure Station #3',
      zone: 'Main Hair Floor',
      status: 'cleaning_turnover',
    },
    {
      id: 'st-04',
      stationNumber: 4,
      stationName: 'Haute Coiffure Station #4',
      zone: 'Main Hair Floor',
      status: 'reserved',
      currentGuestName: 'Natasha Sethi',
      currentSpecialistName: 'Kavita Nair',
      sessionStartedAt: '14:00',
    },
    {
      id: 'st-05',
      stationNumber: 5,
      stationName: 'HydraFacial Clinical Chamber #1',
      zone: 'Private Clinical Suite',
      status: 'occupied',
      currentGuestName: 'Meera Sengupta',
      currentSpecialistName: 'Dr. Priya Sharma',
      currentTreatmentName: 'HydraFacial Platinum MD',
      sessionStartedAt: '10:00',
      sessionDurationMinutes: 75,
      minutesRemaining: 15,
    },
    {
      id: 'st-06',
      stationNumber: 6,
      stationName: 'Alma Soprano Laser Suite',
      zone: 'Private Clinical Suite',
      status: 'available',
    },
    {
      id: 'st-07',
      stationNumber: 7,
      stationName: 'Japanese Head Spa Basin #1',
      zone: 'Hair Wash Spa',
      status: 'occupied',
      currentGuestName: 'Pooja Varma',
      currentSpecialistName: 'Kavita Nair',
      currentTreatmentName: 'Scalp Detox Clarifying Bath',
      sessionStartedAt: '11:15',
      sessionDurationMinutes: 30,
      minutesRemaining: 10,
    },
    {
      id: 'st-08',
      stationNumber: 8,
      stationName: 'Nail Architecture Bar Station #1',
      zone: 'Nail Lounge',
      status: 'available',
    },
  ]);

  const [selectedStation, setSelectedStation] = useState<StylingStationInfo | null>(null);

  const getStatusBadge = (status: StationOccupancyStatus) => {
    switch (status) {
      case 'available':
        return <Badge variant="success" size="xs" withDot>Station Available</Badge>;
      case 'occupied':
        return <Badge variant="danger" size="xs" withDot>Session In Progress</Badge>;
      case 'cleaning_turnover':
        return <Badge variant="warning" size="xs" withDot>Sanitizing Station</Badge>;
      case 'reserved':
        return <Badge variant="info" size="xs" withDot>Reserved for Guest</Badge>;
    }
  };

  const handleMarkCleaned = (stationId: string) => {
    setStations(
      stations.map((st) => (st.id === stationId ? { ...st, status: 'available' } : st))
    );
  };

  return (
    <div className="space-y-6 text-xs">
      {/* Header & Overview */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-[#F3EDE2]">
        <div>
          <h3 className="font-serif font-bold text-lg text-stone-900 flex items-center gap-2">
            <Scissors className="w-4 h-4 text-[#8C2D4A]" />
            Live Salon Floor & Chair Occupancy Management
          </h3>
          <p className="text-xs text-stone-500 mt-0.5">
            Real-time station monitoring across main styling floor, private aesthetic suites, and nail lounges
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-white border border-[#E8DFC8] flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <span className="font-semibold text-stone-700">
              {stations.filter((s) => s.status === 'available').length} Free
            </span>
          </div>
          <div className="p-2 rounded-xl bg-white border border-[#E8DFC8] flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
            <span className="font-semibold text-stone-700">
              {stations.filter((s) => s.status === 'occupied').length} Occupied
            </span>
          </div>
          <div className="p-2 rounded-xl bg-white border border-[#E8DFC8] flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
            <span className="font-semibold text-stone-700">
              {stations.filter((s) => s.status === 'cleaning_turnover').length} Cleaning
            </span>
          </div>
        </div>
      </div>

      {/* Grid of Stations */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stations.map((st) => {
          const isOccupied = st.status === 'occupied';

          return (
            <div
              key={st.id}
              onClick={() => setSelectedStation(st)}
              className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between space-y-3 ${
                isOccupied
                  ? 'bg-rose-50/40 border-rose-200 hover:border-rose-400'
                  : st.status === 'cleaning_turnover'
                  ? 'bg-amber-50/40 border-amber-200 hover:border-amber-400'
                  : 'bg-white border-[#E8DFC8] hover:border-[#8C2D4A]/50'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] text-stone-400 font-bold uppercase">
                    {st.zone}
                  </span>
                  {getStatusBadge(st.status)}
                </div>

                <h4 className="font-serif font-bold text-sm text-stone-900 leading-snug">
                  {st.stationName}
                </h4>

                {isOccupied && (
                  <div className="p-2.5 rounded-xl bg-white/80 border border-stone-200/80 space-y-1">
                    <div className="flex items-center justify-between font-bold text-stone-900">
                      <span>{st.currentGuestName}</span>
                      <span className="text-rose-600 font-mono text-[11px]">
                        {st.minutesRemaining}m left
                      </span>
                    </div>
                    <div className="text-[10px] text-stone-500 truncate">
                      {st.currentTreatmentName}
                    </div>
                    <div className="text-[10px] text-stone-400">
                      Stylist: <strong>{st.currentSpecialistName}</strong>
                    </div>
                  </div>
                )}

                {st.status === 'cleaning_turnover' && (
                  <div className="p-2.5 rounded-xl bg-white/80 border border-amber-200 text-amber-900 space-y-1.5">
                    <span className="block font-bold">Turnaround in progress</span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleMarkCleaned(st.id);
                      }}
                      className="w-full py-1 text-center bg-amber-600 text-white rounded-lg font-bold text-[10px] uppercase hover:bg-amber-700 cursor-pointer"
                    >
                      Release Station as Cleaned
                    </button>
                  </div>
                )}
              </div>

              <div className="pt-2 border-t border-stone-100 flex items-center justify-between text-[10px] text-stone-400">
                <span>Station #{st.stationNumber}</span>
                <span className="text-[#8C2D4A] font-bold">Click for actions</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
