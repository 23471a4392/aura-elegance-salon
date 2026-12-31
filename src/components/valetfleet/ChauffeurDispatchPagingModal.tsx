import React, { useState } from 'react';
import { MASTER_CHAUFFEUR_PAGING, ChauffeurPagingTicket } from '../../data/valetFleetData';
import { Modal } from '../ui/Modal';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  Car,
  Bell,
  PhoneCall,
  CheckCircle2,
  Clock,
  Sparkles
} from 'lucide-react';

export interface ChauffeurDispatchPagingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPagingDispatched?: (ticket: ChauffeurPagingTicket) => void;
}

export const ChauffeurDispatchPagingModal: React.FC<ChauffeurDispatchPagingModalProps> = ({
  isOpen,
  onClose,
  onPagingDispatched,
}) => {
  const [patronName, setPatronName] = useState('Ananya Reddy');
  const [chauffeurName, setChauffeurName] = useState('Ramesh Gowda');
  const [mobile, setMobile] = useState('+91 98860 55441');
  const [vehicle, setVehicle] = useState('Porsche Taycan 4S (KA 03 NB 0001)');
  const [arrivalMins, setArrivalMins] = useState<number>(10);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const record: ChauffeurPagingTicket = {
      ticketId: `CHAUF-PAGE-0${Math.floor(10 + Math.random() * 90)}`,
      patronName,
      chauffeurName,
      chauffeurMobileNumber: mobile,
      vehicleMakeModel: vehicle,
      sanctuaryPorteCochereArrivalMinutes: arrivalMins,
      assignedButler: 'Farooq (Senior Valet Concierge)',
      pagingNotificationStatus: 'chauffeur_confirmed_en_route',
    };

    onPagingDispatched?.(record);
    alert(`Chauffeur ${chauffeurName} paged via SMS & Valet Lounge PA system! Vehicle will arrive at Porte-Cochère in ${arrivalMins} minutes.`);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="md"
      title="Patron Chauffeur Curbside Paging System"
      subtitle="Dispatches automated SMS and Chauffeur Lounge audio announcement"
    >
      <form onSubmit={handleSubmit} className="space-y-4 text-xs text-stone-800">
        <div>
          <label className="block text-[11px] font-bold text-stone-700 mb-1">
            VIP Patron Name *
          </label>
          <input
            type="text"
            required
            value={patronName}
            onChange={(e) => setPatronName(e.target.value)}
            className="w-full px-3 py-1.5 rounded-lg border border-[#E8DFC8] bg-white text-xs font-serif font-bold"
          />
        </div>

        <div>
          <label className="block text-[11px] font-bold text-stone-700 mb-1">
            Chauffeur Name & Contact Mobile *
          </label>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              required
              value={chauffeurName}
              onChange={(e) => setChauffeurName(e.target.value)}
              className="px-3 py-1.5 rounded-lg border border-[#E8DFC8] bg-white text-xs"
            />
            <input
              type="text"
              required
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              className="px-3 py-1.5 rounded-lg border border-[#E8DFC8] bg-white text-xs font-mono"
            />
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-bold text-stone-700 mb-1">
            Vehicle Make, Model & Plate *
          </label>
          <input
            type="text"
            required
            value={vehicle}
            onChange={(e) => setVehicle(e.target.value)}
            className="w-full px-3 py-1.5 rounded-lg border border-[#E8DFC8] bg-white text-xs font-mono"
          />
        </div>

        <div>
          <label className="block text-[11px] font-bold text-stone-700 mb-1">
            Curbside Porte-Cochère Arrival Target: {arrivalMins} Minutes
          </label>
          <input
            type="range"
            min="5"
            max="30"
            step="5"
            value={arrivalMins}
            onChange={(e) => setArrivalMins(Number(e.target.value))}
            className="w-full accent-[#8C2D4A] cursor-pointer"
          />
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-stone-200">
          <Button variant="ghost" size="sm" type="button" onClick={onClose}>
            Cancel
          </Button>

          <Button variant="primary" size="sm" type="submit" leftIcon={<Bell className="w-4 h-4" />}>
            Transmit Paging Dispatch
          </Button>
        </div>
      </form>
    </Modal>
  );
};
