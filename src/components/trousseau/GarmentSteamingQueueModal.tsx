import React, { useState } from 'react';
import { GarmentSteamingQueueItem } from '../../data/trousseauData';
import { Modal } from '../ui/Modal';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  Wind,
  Sparkles,
  CheckCircle2,
  Clock,
  Shirt
} from 'lucide-react';

export interface GarmentSteamingQueueModalProps {
  isOpen: boolean;
  onClose: () => void;
  onQueueItemAdded?: (item: GarmentSteamingQueueItem) => void;
}

export const GarmentSteamingQueueModal: React.FC<GarmentSteamingQueueModalProps> = ({
  isOpen,
  onClose,
  onQueueItemAdded,
}) => {
  const [clientName, setClientName] = useState('Ananya Reddy');
  const [designerLabel, setDesignerLabel] = useState('Sabyasachi Mukherjee');
  const [garmentType, setGarmentType] = useState<GarmentSteamingQueueItem['garmentType']>('Heavy Zardozi Velvet Lehenga');
  const [targetSuite, setTargetSuite] = useState('Bridal Penthouse Suite 01');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const record: GarmentSteamingQueueItem = {
      id: `stm-${Date.now()}`,
      ticketNumber: `STM-2026-1${Math.floor(10 + Math.random() * 90)}`,
      clientBrideOrGroomName: clientName,
      designerLabel,
      garmentType,
      steamerMethod: 'Laurastar Pro Pulse Steam (150°C)',
      targetStationOrSuite: targetSuite,
      status: 'in_queue',
    };

    onQueueItemAdded?.(record);
    alert(`Garment Steaming Ticket #${record.ticketNumber} created for ${designerLabel} garment!`);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="md"
      title="Designer Couture Garment Steaming Queue"
      subtitle="Laurastar Switzerland 150°C dry micro-pulse steam preservation"
    >
      <form onSubmit={handleSubmit} className="space-y-4 text-xs text-stone-800">
        <div>
          <label className="block text-[11px] font-bold text-stone-700 mb-1">
            Client Full Name *
          </label>
          <input
            type="text"
            required
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
            className="w-full px-3 py-1.5 rounded-lg border border-[#E8DFC8] bg-white text-xs font-serif font-bold"
          />
        </div>

        <div>
          <label className="block text-[11px] font-bold text-stone-700 mb-1">
            Couture Designer Label *
          </label>
          <select
            value={designerLabel}
            onChange={(e) => setDesignerLabel(e.target.value)}
            className="w-full px-3 py-1.5 rounded-lg border border-[#E8DFC8] bg-white text-xs font-medium"
          >
            <option value="Sabyasachi Mukherjee">Sabyasachi Mukherjee</option>
            <option value="Manish Malhotra">Manish Malhotra</option>
            <option value="Tarun Tahiliani">Tarun Tahiliani</option>
            <option value="Raw Mango">Raw Mango</option>
            <option value="Anita Dongre">Anita Dongre</option>
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-bold text-stone-700 mb-1">
            Garment Classification *
          </label>
          <select
            value={garmentType}
            onChange={(e) => setGarmentType(e.target.value as any)}
            className="w-full px-3 py-1.5 rounded-lg border border-[#E8DFC8] bg-white text-xs font-medium"
          >
            <option value="Heavy Zardozi Velvet Lehenga">Heavy Zardozi Velvet Lehenga</option>
            <option value="Raw Silk Sherwani with Stole">Raw Silk Sherwani with Stole</option>
            <option value="Organza Muhurtham Saree">Organza Muhurtham Saree</option>
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-bold text-stone-700 mb-1">
            Delivery Station / Chamber *
          </label>
          <input
            type="text"
            required
            value={targetSuite}
            onChange={(e) => setTargetSuite(e.target.value)}
            className="w-full px-3 py-1.5 rounded-lg border border-[#E8DFC8] bg-white text-xs"
          />
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-stone-200">
          <Button variant="ghost" size="sm" type="button" onClick={onClose}>
            Cancel
          </Button>

          <Button variant="primary" size="sm" type="submit" leftIcon={<Wind className="w-4 h-4" />}>
            Dispatch to Steaming Attendant
          </Button>
        </div>
      </form>
    </Modal>
  );
};
