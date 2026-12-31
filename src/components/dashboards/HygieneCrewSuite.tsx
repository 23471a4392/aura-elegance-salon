import React, { useState } from 'react';
import { HygieneDashboardView } from '../hygiene/HygieneDashboardView';
import { AutoclaveLogModal, AutoclaveCycleRecord } from '../hygiene/AutoclaveLogModal';
import { RoomSanitizationChecklistView } from '../hygiene/RoomSanitizationChecklistView';
import { HospitalGradeAsepsisSuite } from '../hygiene/HospitalGradeAsepsisSuite';
import { OccupationalSafetyHealthSuite } from '../safety/OccupationalSafetyHealthSuite';
import { SanctuaryIotFacilitySuite } from '../iot/SanctuaryIotFacilitySuite';
import { StaffAttendanceManager } from '../attendance/StaffAttendanceManager';
import { MASTER_STAFF_MEMBERS } from '../../data/staffData';
import { Tabs } from '../ui/Tabs';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  ShieldCheck,
  Sparkles,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Plus,
  Play,
  RotateCcw,
  Shirt,
  Trash2,
  Activity,
} from 'lucide-react';

export const HygieneCrewSuite: React.FC = () => {
  const currentStaff = MASTER_STAFF_MEMBERS[3]; // Sunita Devi

  const [activeTab, setActiveTab] = useState<'protocols' | 'turnover' | 'asepsis' | 'safety' | 'iot' | 'autoclave' | 'attendance'>('protocols');
  const [isAutoclaveModalOpen, setIsAutoclaveModalOpen] = useState(false);
  const [autoclaveLogs, setAutoclaveLogs] = useState<AutoclaveCycleRecord[]>([
    {
      id: 'cycle-01',
      batchNumber: 'AUTO-2026-819',
      chamberTempCelsius: 134.2,
      vacuumPressureBar: 2.15,
      holdingTimeMinutes: 18,
      indicatorStripResult: 'Passed (Dark Black)',
      instrumentsSterilizedSummary: '24x Precision Shears, 16x Cuticle Nippers',
      supervisorName: 'Sunita Devi',
      timestamp: '2026-09-03T08:30:00Z',
    },
  ]);

  const tabs = [
    { id: 'protocols' as const, label: 'Hygiene & SOP Protocols', icon: <ShieldCheck className="w-3.5 h-3.5" /> },
    { id: 'turnover' as const, label: 'Suite Disinfection Turnover', icon: <Sparkles className="w-3.5 h-3.5" /> },
    { id: 'asepsis' as const, label: 'Linen & Spore Incubation Hub', icon: <Shirt className="w-3.5 h-3.5" /> },
    { id: 'safety' as const, label: 'MSDS Safety & Bio-Hazard Waste', icon: <Trash2 className="w-3.5 h-3.5" /> },
    { id: 'iot' as const, label: 'Facility Water & IoT Sensors', icon: <Activity className="w-3.5 h-3.5" /> },
    { id: 'autoclave' as const, label: `Autoclave Cycles (${autoclaveLogs.length})`, icon: <CheckCircle2 className="w-3.5 h-3.5" /> },
    { id: 'attendance' as const, label: 'Shift Clock & Breaks', icon: <Clock className="w-3.5 h-3.5" /> },
  ];

  return (
    <div className="space-y-6 text-xs animate-fadeIn">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-emerald-950 via-stone-900 to-teal-950 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-lg">
        <div className="space-y-1">
          <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
            Biosafety & Central Sterile Supply Department (CSSD)
          </span>
          <h2 className="font-serif text-2xl font-bold text-white">
            Hospital-Grade Sanitation & Asepsis Terminal
          </h2>
          <p className="text-xs text-emerald-200">
            Lead: {currentStaff.name} ({currentStaff.designation}) • Indiranagar Flagship
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="gold"
            size="sm"
            leftIcon={<ShieldCheck className="w-4 h-4" />}
            onClick={() => setIsAutoclaveModalOpen(true)}
          >
            Log Autoclave Cycle
          </Button>
        </div>
      </div>

      <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />

      {/* Tab 1: Protocols */}
      {activeTab === 'protocols' && (
        <HygieneDashboardView
          onLogAutoclave={() => setIsAutoclaveModalOpen(true)}
        />
      )}

      {/* Tab 2: Suite Turnover */}
      {activeTab === 'turnover' && (
        <div className="space-y-6">
          <RoomSanitizationChecklistView
            roomName="Private Laser Suite #1"
            onRoomReady={(r) => alert(`${r} marked 100% sterilized and ready for next guest!`)}
          />
          <RoomSanitizationChecklistView
            roomName="HydraFacial Clinical Chamber #2"
            onRoomReady={(r) => alert(`${r} marked 100% sterilized and ready for next guest!`)}
          />
        </div>
      )}

      {/* Tab 2.5: Hospital-Grade Asepsis & Linen Hub */}
      {activeTab === 'asepsis' && <HospitalGradeAsepsisSuite />}

      {/* Tab 2.6: MSDS Chemical Safety & Bio-Hazard Waste */}
      {activeTab === 'safety' && <OccupationalSafetyHealthSuite />}

      {/* Tab 2.7: Smart Facility IoT & Soft Water */}
      {activeTab === 'iot' && <SanctuaryIotFacilitySuite />}

      {/* Tab 3: Autoclave Logs */}
      {activeTab === 'autoclave' && (
        <div className="bg-white rounded-3xl border border-[#E8DFC8] p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#F3EDE2]">
            <h3 className="font-serif font-bold text-base text-stone-900">
              Sterilization Batch Log History (Euronda Class B Vacuum)
            </h3>
            <Button
              variant="primary"
              size="xs"
              onClick={() => setIsAutoclaveModalOpen(true)}
            >
              + Log New Cycle
            </Button>
          </div>

          <div className="space-y-3">
            {autoclaveLogs.map((log) => (
              <div
                key={log.id}
                className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E8DFC8] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-xs text-[#8C2D4A]">{log.batchNumber}</span>
                    <Badge variant="success" size="xs" withDot>{log.indicatorStripResult}</Badge>
                  </div>
                  <p className="text-xs text-stone-700">{log.instrumentsSterilizedSummary}</p>
                  <p className="text-[10px] text-stone-400">
                    Chamber: {log.chamberTempCelsius}°C • {log.vacuumPressureBar} Bar • Holding: {log.holdingTimeMinutes} mins • Verified by {log.supervisorName}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: Shift Attendance */}
      {activeTab === 'attendance' && (
        <StaffAttendanceManager currentStaff={currentStaff} />
      )}

      {/* Autoclave Modal */}
      {isAutoclaveModalOpen && (
        <AutoclaveLogModal
          isOpen={isAutoclaveModalOpen}
          onClose={() => setIsAutoclaveModalOpen(false)}
          defaultSupervisor={currentStaff.name}
          onLogCompleted={(record) => {
            setAutoclaveLogs([record, ...autoclaveLogs]);
            alert(`Sterilization cycle #${record.batchNumber} recorded successfully!`);
          }}
        />
      )}
    </div>
  );
};
