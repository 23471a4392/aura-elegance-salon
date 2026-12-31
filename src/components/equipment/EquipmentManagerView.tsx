import React, { useState } from 'react';
import { SalonEquipmentDevice, SALON_EQUIPMENT_DATA } from '../../data/equipmentData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { formatINR, formatHumanDate } from '../../utils/formatters';
import { ShieldCheck, Wrench, Clock, AlertTriangle, CheckCircle2, Plus, Phone, Calendar } from 'lucide-react';

export interface EquipmentManagerViewProps {
  onLogMaintenance?: (equipment: SalonEquipmentDevice) => void;
  branchName?: string;
}

export const EquipmentManagerView: React.FC<EquipmentManagerViewProps> = ({
  onLogMaintenance,
  branchName = 'Indiranagar 100ft Flagship',
}) => {
  const [equipmentList, setEquipmentList] = useState<SalonEquipmentDevice[]>(SALON_EQUIPMENT_DATA);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredEquipment = equipmentList.filter((eq) => {
    if (selectedCategory === 'all') return true;
    return eq.category === selectedCategory;
  });

  const getStatusBadge = (status: SalonEquipmentDevice['status']) => {
    switch (status) {
      case 'operational':
        return <Badge variant="success" size="xs" withDot>100% Operational</Badge>;
      case 'maintenance_due':
        return <Badge variant="warning" size="xs" withDot>Calibration Due</Badge>;
      case 'under_repair':
        return <Badge variant="danger" size="xs" withDot>Under AMC Service</Badge>;
      default:
        return <Badge variant="stone" size="xs">Quarantined</Badge>;
    }
  };

  return (
    <div className="space-y-6 text-xs">
      {/* Header & KPI Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-3xl bg-white border border-[#E8DFC8] shadow-xs space-y-1">
          <span className="text-[10px] uppercase font-bold text-stone-400">Total Installed Assets</span>
          <div className="font-serif text-3xl font-bold text-stone-900">{equipmentList.length} Medical Devices</div>
          <span className="text-[11px] text-emerald-700 font-semibold">100% Comprehensive AMC Coverage</span>
        </div>

        <div className="p-5 rounded-3xl bg-white border border-[#E8DFC8] shadow-xs space-y-1">
          <span className="text-[10px] uppercase font-bold text-stone-400">Total Capital Investment</span>
          <div className="font-serif text-3xl font-bold text-[#8C2D4A]">
            {formatINR(equipmentList.reduce((sum, e) => sum + e.purchaseCostINR, 0))}
          </div>
          <span className="text-[11px] text-stone-500">Clinical aesthetic & styling hardware</span>
        </div>

        <div className="p-5 rounded-3xl bg-white border border-[#E8DFC8] shadow-xs space-y-1">
          <span className="text-[10px] uppercase font-bold text-stone-400">Calibration Safety Standard</span>
          <div className="font-serif text-3xl font-bold text-emerald-700">NABH Passed</div>
          <span className="text-[11px] text-stone-500">Next cycle due in 98 days</span>
        </div>
      </div>

      {/* Equipment List */}
      <div className="bg-white rounded-3xl border border-[#E8DFC8] p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-[#F3EDE2]">
          <div>
            <h3 className="font-serif font-bold text-lg text-stone-900 flex items-center gap-2">
              <Wrench className="w-4 h-4 text-[#8C2D4A]" />
              Salon Medical Equipment & Styling Hardware Ledger
            </h3>
            <p className="text-xs text-stone-500 mt-0.5">
              Serial numbers, optical calibration logs, AMC contracts, and shot pulse counters for {branchName}
            </p>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto">
            {['all', 'Laser Medical Device', 'Clinical Facial System', 'Sterilization CSSD', 'Salon Styling Furniture'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl font-bold text-xs transition-all whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#8C2D4A] text-white shadow-xs'
                    : 'bg-[#FAF7F2] text-stone-600 border border-[#E8DFC8] hover:bg-stone-100'
                }`}
              >
                {cat === 'all' ? 'All Devices' : cat}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {filteredEquipment.map((eq) => (
            <div
              key={eq.id}
              className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#E8DFC8] flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
            >
              <div className="space-y-2 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-mono font-bold text-xs text-[#8C2D4A]">{eq.serialNumber}</span>
                  <strong className="text-stone-900 text-sm">{eq.name}</strong>
                  {getStatusBadge(eq.status)}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-stone-600 text-xs">
                  <div>Model: <strong>{eq.model}</strong></div>
                  <div>Installed In: <strong>{eq.installedSuiteOrZone}</strong></div>
                  <div>Manufacturer: <strong>{eq.manufacturer}</strong></div>
                </div>

                <div className="flex items-center gap-4 text-[11px] text-stone-500 pt-1 border-t border-[#E8DFC8]/60 flex-wrap">
                  <span>Last Calibrated: <strong>{formatHumanDate(eq.lastCalibrationDate)}</strong></span>
                  <span>Next Due: <strong>{formatHumanDate(eq.nextCalibrationDueDate)}</strong></span>
                  {eq.totalOperatingHoursOrPulses > 0 && (
                    <span className="font-mono text-stone-700">
                      Pulses: <strong>{eq.totalOperatingHoursOrPulses.toLocaleString()}</strong>
                      {eq.maxRecommendedPulsesBeforeService && ` / ${eq.maxRecommendedPulsesBeforeService.toLocaleString()}`}
                    </span>
                  )}
                  <span className="text-emerald-700 font-semibold">AMC: {eq.amcVendorName} ({eq.amcVendorPhone})</span>
                </div>
              </div>

              {onLogMaintenance && (
                <div className="shrink-0">
                  <Button
                    variant="outline"
                    size="xs"
                    leftIcon={<Wrench className="w-3.5 h-3.5 text-[#8C2D4A]" />}
                    onClick={() => onLogMaintenance(eq)}
                  >
                    Log Calibration
                  </Button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
