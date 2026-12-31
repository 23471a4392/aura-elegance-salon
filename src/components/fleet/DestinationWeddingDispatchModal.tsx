import React, { useState } from 'react';
import { DestinationWeddingContract } from '../../data/fleetData';
import { Modal } from '../ui/Modal';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { formatINR } from '../../utils/formatters';
import {
  Crown,
  MapPin,
  Calendar,
  Users,
  FileCheck,
  Printer
} from 'lucide-react';

export interface DestinationWeddingDispatchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onContractIssued?: (contract: DestinationWeddingContract) => void;
}

export const DestinationWeddingDispatchModal: React.FC<DestinationWeddingDispatchModalProps> = ({
  isOpen,
  onClose,
  onContractIssued,
}) => {
  const [brideName, setBrideName] = useState('Radhika Singhania');
  const [destination, setDestination] = useState('The Leela Palace, Udaipur (Lake Pichola)');
  const [datesRange, setDatesRange] = useState('Nov 12 - Nov 16, 2026 (4 Days)');
  const [leadStylist, setLeadStylist] = useState('Kavita Nair (Creative Hair Director)');
  const [artistCount, setArtistCount] = useState<number>(6);
  const [totalPrice, setTotalPrice] = useState<number>(1450000);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const record: DestinationWeddingContract = {
      id: `wed-${Date.now()}`,
      contractNumber: `WED-OUT-2026-00${Math.floor(10 + Math.random() * 90)}`,
      clientBrideName: brideName,
      destinationLocation: destination,
      datesRange,
      assignedLeadStylistName: leadStylist,
      artistTeamCount: Number(artistCount),
      contractPackageTotalINR: Number(totalPrice),
      advanceDepositPaidINR: Math.round(Number(totalPrice) * 0.5),
      dispatchStatus: 'scheduled',
    };

    onContractIssued?.(record);
    alert(`Destination Wedding Contract #${record.contractNumber} issued for ${destination}!`);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="lg"
      title="Outstation Destination Wedding & Palace Dispatch Contract"
      subtitle={`Artistry Team & Mobile Vanity Truck Logistics • Bride: ${brideName}`}
    >
      <form onSubmit={handleSubmit} className="space-y-4 text-xs text-stone-800">
        <div className="p-4 rounded-xl bg-stone-900 text-white flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] text-[#D4AF37] uppercase font-bold tracking-wider block">
              Palace & Resort Destination Service
            </span>
            <strong className="font-serif text-base text-white block">
              {destination}
            </strong>
          </div>
          <Badge variant="gold" size="xs">
            50% Advance Token
          </Badge>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-[11px] font-bold text-stone-700 mb-1">
              Bride / Client Full Name *
            </label>
            <input
              type="text"
              required
              value={brideName}
              onChange={(e) => setBrideName(e.target.value)}
              className="w-full px-3 py-1.5 rounded-lg border border-[#E8DFC8] bg-white text-xs font-serif font-bold"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-stone-700 mb-1">
              Wedding Dates & Duration *
            </label>
            <input
              type="text"
              required
              value={datesRange}
              onChange={(e) => setDatesRange(e.target.value)}
              className="w-full px-3 py-1.5 rounded-lg border border-[#E8DFC8] bg-white text-xs"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-stone-700 mb-1">
              Assigned Lead Hair & Makeup Director *
            </label>
            <select
              value={leadStylist}
              onChange={(e) => setLeadStylist(e.target.value)}
              className="w-full px-3 py-1.5 rounded-lg border border-[#E8DFC8] bg-white text-xs font-medium"
            >
              <option value="Kavita Nair (Creative Hair Director)">Kavita Nair (Creative Hair Director)</option>
              <option value="Meera Sengupta (Senior Bridal Couturier)">Meera Sengupta (Senior Bridal Couturier)</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-stone-700 mb-1">
              Artist Entourage Count *
            </label>
            <input
              type="number"
              min="2"
              max="12"
              value={artistCount}
              onChange={(e) => setArtistCount(Number(e.target.value))}
              className="w-full px-3 py-1.5 rounded-lg border border-[#E8DFC8] bg-white text-xs font-mono font-bold"
            />
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-bold text-stone-700 mb-1">
            Total Contract Outstation Tariff (INR) *
          </label>
          <input
            type="number"
            required
            value={totalPrice}
            onChange={(e) => setTotalPrice(Number(e.target.value))}
            className="w-full px-3 py-2 rounded-lg border border-[#E8DFC8] bg-[#FAF7F2] font-mono font-bold text-sm text-[#8C2D4A]"
          />
          <span className="text-[10px] text-stone-400">
            Covers artist air travel, luxury vanity truck transport, 5-star resort per-diem, and all hair/makeup rituals for 4 days.
          </span>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-stone-200">
          <Button variant="ghost" size="sm" type="button" onClick={onClose}>
            Cancel
          </Button>

          <Button variant="primary" size="sm" type="submit" leftIcon={<FileCheck className="w-4 h-4" />}>
            Ratify Destination Contract
          </Button>
        </div>
      </form>
    </Modal>
  );
};
