import React, { useState } from 'react';
import {
  MASTER_LOCKERS,
  SAMPLE_VALET_VEHICLES,
  ClientDigitalLocker,
  ValetVehicleRecord
} from '../../data/valetVaultData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  Lock,
  Unlock,
  Car,
  Zap,
  ShieldCheck,
  KeyRound,
  Plus,
  Clock,
  CheckCircle2
} from 'lucide-react';

export interface ValetLockerManagerViewProps {
  onOpenVaultModal?: () => void;
}

export const ValetLockerManagerView: React.FC<ValetLockerManagerViewProps> = ({
  onOpenVaultModal,
}) => {
  const [lockers, setLockers] = useState<ClientDigitalLocker[]>(MASTER_LOCKERS);
  const [vehicles, setVehicles] = useState<ValetVehicleRecord[]>(SAMPLE_VALET_VEHICLES);
  const [activeSection, setActiveSection] = useState<'all' | 'Ground Floor Salon' | 'Bridal Penthouse' | 'Spa Sanctuary'>('all');

  const handleReleaseLocker = (lockerNumber: string) => {
    setLockers(
      lockers.map((l) =>
        l.lockerNumber === lockerNumber
          ? {
              ...l,
              isOccupied: false,
              assignedCustomerId: undefined,
              assignedCustomerName: undefined,
              digitalOtpPin: undefined,
              containsJewelleryDeposit: false,
            }
          : l
      )
    );
    alert(`Locker ${lockerNumber} released and sanitized for next guest.`);
  };

  const handleDispatchCar = (tokenNumber: string) => {
    setVehicles(
      vehicles.map((v) =>
        v.tokenNumber === tokenNumber ? { ...v, status: 'requested_for_departure' } : v
      )
    );
    alert(`Valet alert dispatched! Vehicle ${tokenNumber} being brought to portico entrance.`);
  };

  const filteredLockers =
    activeSection === 'all'
      ? lockers
      : lockers.filter((l) => l.suiteSection === activeSection);

  return (
    <div className="space-y-6 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs text-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#F3EDE2]">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-serif font-bold text-xl text-stone-900 flex items-center gap-2">
              <Lock className="w-5 h-5 text-[#8C2D4A]" />
              Digital Wardrobe Lockers & Valet Custody Hub
            </h3>
            <Badge variant="gold" size="xs">
              Biometric OTP Protected
            </Badge>
          </div>
          <p className="text-stone-500 mt-1">
            Manage electronic lockers for designer sarees & bridal jewellery, plus portico valet parking and EV charging bays.
          </p>
        </div>

        <Button
          variant="gold"
          size="sm"
          leftIcon={<ShieldCheck className="w-4 h-4" />}
          onClick={onOpenVaultModal}
        >
          Issue Jewellery Vault Certificate
        </Button>
      </div>

      {/* Section Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {['all', 'Ground Floor Salon', 'Bridal Penthouse', 'Spa Sanctuary'].map((sec) => (
          <button
            type="button"
            key={sec}
            onClick={() => setActiveSection(sec as any)}
            className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer whitespace-nowrap ${
              activeSection === sec
                ? 'bg-[#8C2D4A] text-white shadow-2xs'
                : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
            }`}
          >
            {sec === 'all' ? 'All Lockers' : sec}
          </button>
        ))}
      </div>

      {/* Lockers Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {filteredLockers.map((locker) => (
          <div
            key={locker.lockerNumber}
            className={`p-4 rounded-2xl border transition-all space-y-3 ${
              locker.isOccupied
                ? 'bg-[#FAF7F2] border-[#8C2D4A]/50 shadow-xs'
                : 'bg-white border-[#E8DFC8]'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono font-bold text-base text-stone-900">
                {locker.lockerNumber}
              </span>
              <Badge variant={locker.isOccupied ? 'danger' : 'success'} size="xs" withDot>
                {locker.isOccupied ? 'Occupied' : 'Available'}
              </Badge>
            </div>

            <div className="space-y-1">
              <span className="text-[10px] text-stone-400 uppercase font-bold block">
                {locker.suiteSection}
              </span>
              {locker.isOccupied ? (
                <>
                  <strong className="text-stone-900 block text-xs truncate">
                    {locker.assignedCustomerName}
                  </strong>
                  <div className="flex items-center gap-1 font-mono text-[11px] text-[#8C2D4A] font-bold">
                    <KeyRound className="w-3.5 h-3.5" /> OTP: {locker.digitalOtpPin}
                  </div>
                </>
              ) : (
                <span className="text-stone-400 italic text-[11px] block">
                  Sanitized & Ready for Patron
                </span>
              )}
            </div>

            {locker.containsJewelleryDeposit && (
              <Badge variant="purple" size="xs">
                Jewellery Vault Sealed
              </Badge>
            )}

            {locker.isOccupied && (
              <Button
                variant="outline"
                size="xs"
                className="w-full"
                leftIcon={<Unlock className="w-3 h-3 text-stone-600" />}
                onClick={() => handleReleaseLocker(locker.lockerNumber)}
              >
                Release Locker
              </Button>
            )}
          </div>
        ))}
      </div>

      {/* Valet Parking Ledger */}
      <div className="space-y-3 pt-4 border-t border-[#F3EDE2]">
        <div className="flex items-center justify-between">
          <h4 className="font-serif font-bold text-sm text-stone-900 flex items-center gap-1.5">
            <Car className="w-4 h-4 text-[#8C2D4A]" />
            Valet Parking & EV Fast Charging Portico Ledger
          </h4>
          <span className="text-[10px] text-stone-400 font-mono">
            {vehicles.length} Vehicles In Custody
          </span>
        </div>

        <div className="overflow-x-auto rounded-xl border border-[#E8DFC8]">
          <table className="w-full text-left">
            <thead className="bg-[#FAF7F2] text-stone-700 font-serif border-b border-[#E8DFC8]">
              <tr>
                <th className="p-3">Valet Token</th>
                <th className="p-3">Patron Name</th>
                <th className="p-3">Vehicle Details</th>
                <th className="p-3">Assigned Bay</th>
                <th className="p-3 text-center">EV Fast Charge</th>
                <th className="p-3 text-center">Status</th>
                <th className="p-3 text-center">Portico Dispatch</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3EDE2]">
              {vehicles.map((veh) => (
                <tr key={veh.id} className="hover:bg-stone-50/50">
                  <td className="p-3 font-mono font-bold text-[#8C2D4A]">
                    {veh.tokenNumber}
                  </td>
                  <td className="p-3 font-medium text-stone-900">
                    {veh.patronName}
                  </td>
                  <td className="p-3">
                    <strong className="block text-stone-800 text-xs">{veh.vehicleMakeModel}</strong>
                    <span className="text-[10px] text-stone-400 font-mono">{veh.licensePlate}</span>
                  </td>
                  <td className="p-3 text-stone-700 text-xs">
                    {veh.parkingBay}
                  </td>
                  <td className="p-3 text-center">
                    {veh.isEvChargingRequested ? (
                      <span className="inline-flex items-center gap-1 text-emerald-700 font-bold font-mono text-[11px]">
                        <Zap className="w-3.5 h-3.5 text-emerald-600" /> Active 60kW
                      </span>
                    ) : (
                      <span className="text-stone-400 text-[10px]">Standard</span>
                    )}
                  </td>
                  <td className="p-3 text-center">
                    <Badge
                      variant={veh.status === 'requested_for_departure' ? 'warning' : 'success'}
                      size="xs"
                      withDot
                    >
                      {veh.status === 'requested_for_departure' ? 'En Route to Portico' : 'Parked Safely'}
                    </Badge>
                  </td>
                  <td className="p-3 text-center">
                    {veh.status === 'parked' ? (
                      <Button
                        variant="primary"
                        size="xs"
                        leftIcon={<Car className="w-3 h-3" />}
                        onClick={() => handleDispatchCar(veh.tokenNumber)}
                      >
                        Request Car
                      </Button>
                    ) : (
                      <span className="text-emerald-700 font-bold text-xs flex items-center justify-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> At Main Gate
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
