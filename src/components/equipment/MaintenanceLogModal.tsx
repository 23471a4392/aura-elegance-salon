import React, { useState } from 'react';
import { SalonEquipmentDevice } from '../../data/equipmentData';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Button } from '../ui/Button';
import { Wrench } from 'lucide-react';

export interface MaintenanceLogModalProps {
  isOpen: boolean;
  onClose: () => void;
  equipment: SalonEquipmentDevice | null;
  onSaveLog: (updatedDevice: SalonEquipmentDevice) => void;
}

export const MaintenanceLogModal: React.FC<MaintenanceLogModalProps> = ({
  isOpen,
  onClose,
  equipment,
  onSaveLog,
}) => {
  if (!isOpen || !equipment) return null;

  const [serviceType, setServiceType] = useState<any>('Routine Calibration');
  const [technicianName, setTechnicianName] = useState('Sanjay Deshmukh (Certified Field Engineer)');
  const [notes, setNotes] = useState('Optical fluence re-calibration and internal vacuum fluid change.');
  const [cost, setCost] = useState<number>(18500);
  const [nextDueDate, setNextDueDate] = useState(
    new Date(Date.now() + 180 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newServiceRecord = {
      serviceDate: new Date().toISOString().split('T')[0],
      serviceType,
      technicianName,
      notes,
      costINR: Number(cost),
    };

    const updated: SalonEquipmentDevice = {
      ...equipment,
      lastCalibrationDate: new Date().toISOString().split('T')[0],
      nextCalibrationDueDate: nextDueDate,
      status: 'operational',
      serviceHistory: [newServiceRecord, ...(equipment.serviceHistory || [])],
    };

    onSaveLog(updated);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="md"
      title="Log Equipment Calibration & Maintenance"
      subtitle={`Device: ${equipment.name} (${equipment.serialNumber})`}
    >
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        <Select
          label="Maintenance Service Category"
          value={serviceType}
          onChange={(e) => setServiceType(e.target.value as any)}
          options={[
            { value: 'Routine Calibration', label: 'Routine Semi-Annual Calibration' },
            { value: 'Preventative AMC Check', label: 'Preventative AMC Inspection' },
            { value: 'Optic Replacement', label: 'Laser Diode / Sapphire Crystal Tip Replacement' },
            { value: 'Emergency Repair', label: 'Unscheduled Mechanical / Electronic Repair' },
          ]}
        />

        <div className="grid grid-cols-2 gap-3">
          <Input
            label="Service Cost (₹ INR)"
            type="number"
            value={cost}
            onChange={(e) => setCost(Number(e.target.value))}
            isRequired
          />

          <Input
            label="Next Calibration Due Date"
            type="date"
            value={nextDueDate}
            onChange={(e) => setNextDueDate(e.target.value)}
            isRequired
          />
        </div>

        <Input
          label="Certified Field Technician Name"
          value={technicianName}
          onChange={(e) => setTechnicianName(e.target.value)}
          isRequired
        />

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
            Work Performed, Replaced Components & Calibration Values
          </label>
          <textarea
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full text-xs text-stone-900 bg-white border border-[#E8DFC8] rounded-xl p-2.5 outline-none"
            required
          />
        </div>

        <div className="pt-4 border-t border-[#F3EDE2] flex items-center justify-end gap-2">
          <Button type="button" variant="outline" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" size="sm" leftIcon={<Wrench className="w-3.5 h-3.5" />}>
            Save Maintenance Record
          </Button>
        </div>
      </form>
    </Modal>
  );
};
