import React, { useState } from 'react';
import { MASTER_EV_CHARGING_BAYS, EvChargingBaySession } from '../../data/valetFleetData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { formatINR } from '../../utils/formatters';
import {
  Zap,
  BatteryCharging,
  Car,
  CheckCircle2,
  Clock,
  Sparkles,
  PhoneCall
} from 'lucide-react';

export interface EvChargingBayTelemetryViewProps {
  onOpenChauffeurModal?: () => void;
}

export const EvChargingBayTelemetryView: React.FC<EvChargingBayTelemetryViewProps> = ({
  onOpenChauffeurModal,
}) => {
  const [bays, setBays] = useState<EvChargingBaySession[]>(MASTER_EV_CHARGING_BAYS);

  return (
    <div className="space-y-6 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs text-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#F3EDE2]">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-serif font-bold text-xl text-stone-900 flex items-center gap-2">
              <BatteryCharging className="w-5 h-5 text-[#8C2D4A]" />
              VIP Valet Electric Vehicle (EV) Rapid Charging Bays
            </h3>
            <Badge variant="gold" size="xs">
              ABB Terra 60kW DC Fast
            </Badge>
          </div>
          <p className="text-stone-500 mt-1">
            Complimentary high-speed replenishment for patron luxury EVs during 3-hour hair spa and bridal styling rituals.
          </p>
        </div>

        <Button
          variant="gold"
          size="sm"
          leftIcon={<Car className="w-4 h-4" />}
          onClick={onOpenChauffeurModal}
        >
          Page Chauffeur to Curbside
        </Button>
      </div>

      {/* Bays Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {bays.map((bay) => (
          <div
            key={bay.bayId}
            className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-4 shadow-xs"
          >
            <div className="flex items-center justify-between">
              <div>
                <span className="font-mono font-bold text-xs text-[#8C2D4A] block">
                  {bay.bayTag}
                </span>
                <strong className="font-serif text-sm text-stone-900 block font-bold">
                  {bay.patronOwnerName} — {bay.vehicleModel}
                </strong>
                <span className="text-[10px] text-stone-400 font-mono">
                  Reg Plate: {bay.licensePlate}
                </span>
              </div>

              <Badge variant="success" size="xs" withDot>
                Rapid Charging Active
              </Badge>
            </div>

            {/* Battery SoC Progress */}
            <div className="space-y-1.5 bg-white p-3.5 rounded-xl border border-[#E8DFC8]">
              <div className="flex justify-between text-[11px]">
                <span className="text-stone-500">State of Charge (SoC):</span>
                <strong className="font-mono text-base text-emerald-700 font-bold">
                  {bay.currentSocPercent}% <span className="text-xs text-stone-400">(Initial: {bay.initialSocPercent}%)</span>
                </strong>
              </div>

              <div className="w-full bg-stone-200 h-2.5 rounded-full overflow-hidden">
                <div
                  className="bg-gradient-to-r from-emerald-500 to-teal-600 h-full rounded-full transition-all"
                  style={{ width: `${bay.currentSocPercent}%` }}
                />
              </div>

              <div className="flex justify-between text-[10px] text-stone-400 font-mono">
                <span>Power: {bay.chargingPowerKw} kW</span>
                <span>Delivered: {bay.energyDeliveredKwh} kWh</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-[#E8DFC8]/60 text-[10px]">
              <span className="text-stone-500">Connector: <strong>{bay.chargerConnectorType}</strong></span>
              <span className="font-bold text-emerald-700">VIP Diamond Perk: ₹0.00 (Complimentary)</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
