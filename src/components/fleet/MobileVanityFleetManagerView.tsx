import React, { useState } from 'react';
import { MASTER_VANITY_FLEET, MobileVanityTruck } from '../../data/fleetData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  Truck,
  MapPin,
  Sparkles,
  Droplets,
  Zap,
  CheckCircle2,
  Navigation,
  Send,
  Plus
} from 'lucide-react';

export interface MobileVanityFleetManagerViewProps {
  onOpenNewContract?: () => void;
}

export const MobileVanityFleetManagerView: React.FC<MobileVanityFleetManagerViewProps> = ({
  onOpenNewContract,
}) => {
  const [fleet, setFleet] = useState<MobileVanityTruck[]>(MASTER_VANITY_FLEET);

  const handleDispatch = (vehicleId: string) => {
    setFleet(
      fleet.map((v) =>
        v.vehicleId === vehicleId
          ? {
              ...v,
              status: 'dispatched_on_location',
              currentLocationGPS: 'En Route to Taj West End Bridal Suite',
            }
          : v
      )
    );
    alert('Mobile Vanity Truck dispatched! GPS route tracking active.');
  };

  return (
    <div className="space-y-6 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs text-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#F3EDE2]">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-serif font-bold text-xl text-stone-900 flex items-center gap-2">
              <Truck className="w-5 h-5 text-[#8C2D4A]" />
              Haute Mobile Vanity Fleet & Sprinter Salon Lounges
            </h3>
            <Badge variant="gold" size="xs">
              Mobile Takara Suite
            </Badge>
          </div>
          <p className="text-stone-500 mt-1">
            Custom Mercedes-Benz Sprinter mobile styling lounges equipped with Takara wash basins, water filtration, and Dyson pro stations.
          </p>
        </div>

        <Button
          variant="gold"
          size="sm"
          leftIcon={<Plus className="w-4 h-4" />}
          onClick={onOpenNewContract}
        >
          Book Destination Wedding
        </Button>
      </div>

      {/* Fleet Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {fleet.map((truck) => (
          <div
            key={truck.vehicleId}
            className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-4 shadow-xs"
          >
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <span className="font-mono font-bold text-xs text-[#8C2D4A]">
                  {truck.vanityCode}
                </span>
                <strong className="font-serif font-bold text-sm text-stone-900 block">
                  {truck.modelName}
                </strong>
                <span className="text-[10px] text-stone-400 font-mono">
                  {truck.licensePlate} • Base: {truck.homeSanctuaryBase}
                </span>
              </div>

              <Badge
                variant={truck.status === 'available_at_base' ? 'success' : 'warning'}
                size="xs"
                withDot
              >
                {truck.status === 'available_at_base' ? 'Available at Base' : 'Dispatched Active'}
              </Badge>
            </div>

            {/* GPS Telemetry */}
            <div className="p-3 rounded-xl bg-white border border-[#E8DFC8] flex items-center justify-between">
              <div className="flex items-center gap-2 text-stone-800">
                <Navigation className="w-4 h-4 text-[#8C2D4A]" />
                <span className="font-medium text-xs truncate max-w-[200px]">
                  {truck.currentLocationGPS}
                </span>
              </div>

              <div className="flex items-center gap-3 font-mono text-[10px] text-stone-500">
                <span className="flex items-center gap-1 text-blue-600">
                  <Droplets className="w-3 h-3" /> {truck.freshWaterTankLiters}L Water
                </span>
                <span className="flex items-center gap-1 text-amber-600">
                  <Zap className="w-3 h-3" /> {truck.silentGeneratorRunHours}h Gen
                </span>
              </div>
            </div>

            {/* Amenities List */}
            <div className="space-y-1 text-[11px] text-stone-600">
              <span className="text-[10px] text-stone-400 font-bold uppercase block">
                Onboard Luxury Amenities:
              </span>
              <ul className="list-disc pl-4 space-y-0.5">
                {truck.onboardAmenities.map((amenity, idx) => (
                  <li key={idx}>{amenity}</li>
                ))}
              </ul>
            </div>

            {/* Action */}
            <div className="pt-2 border-t border-[#E8DFC8]/60">
              {truck.status === 'available_at_base' ? (
                <Button
                  variant="primary"
                  size="xs"
                  className="w-full"
                  leftIcon={<Send className="w-3 h-3" />}
                  onClick={() => handleDispatch(truck.vehicleId)}
                >
                  Dispatch On-Location
                </Button>
              ) : (
                <span className="text-emerald-700 font-bold text-xs flex items-center justify-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Mobile Salon In Service
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
