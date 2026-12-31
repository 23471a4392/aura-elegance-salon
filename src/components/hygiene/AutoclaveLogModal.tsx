import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Button } from '../ui/Button';
import { ShieldCheck, CheckCircle2 } from 'lucide-react';

export interface AutoclaveCycleRecord {
  id: string;
  batchNumber: string;
  chamberTempCelsius: number;
  vacuumPressureBar: number;
  holdingTimeMinutes: number;
  indicatorStripResult: 'Passed (Dark Black)' | 'Failed (Review Cycle)';
  instrumentsSterilizedSummary: string;
  supervisorName: string;
  timestamp: string;
}

export interface AutoclaveLogModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogCompleted: (record: AutoclaveCycleRecord) => void;
  defaultSupervisor?: string;
}

export const AutoclaveLogModal: React.FC<AutoclaveLogModalProps> = ({
  isOpen,
  onClose,
  onLogCompleted,
  defaultSupervisor = 'Sunita Devi (Hygiene Lead)',
}) => {
  if (!isOpen) return null;

  const [batchNumber, setBatchNumber] = useState(`AUTO-2026-${Math.floor(100 + Math.random() * 900)}`);
  const [temp, setTemp] = useState<number>(134);
  const [pressure, setPressure] = useState<number>(2.1);
  const [duration, setDuration] = useState<number>(18);
  const [instruments, setInstruments] = useState('24x Precision Shears, 16x Cuticle Nippers, 12x Comedone Extractors');
  const [result, setResult] = useState<'Passed (Dark Black)' | 'Failed (Review Cycle)'>('Passed (Dark Black)');
  const [supervisor, setSupervisor] = useState(defaultSupervisor);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const record: AutoclaveCycleRecord = {
      id: `cycle-${Date.now()}`,
      batchNumber,
      chamberTempCelsius: Number(temp),
      vacuumPressureBar: Number(pressure),
      holdingTimeMinutes: Number(duration),
      indicatorStripResult: result,
      instrumentsSterilizedSummary: instruments,
      supervisorName: supervisor,
      timestamp: new Date().toISOString(),
    };

    onLogCompleted(record);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="md"
      title="Log Class B Vacuum Autoclave Sterilization Cycle"
      subtitle="Medical-grade instrument decontamination & biological indicator validation"
    >
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        <div className="grid grid-cols-2 gap-3">
          <Input
            label="Cycle Batch Number"
            value={batchNumber}
            onChange={(e) => setBatchNumber(e.target.value)}
            isRequired
          />
          <Input
            label="Chamber Temperature (°C)"
            type="number"
            value={temp}
            onChange={(e) => setTemp(Number(e.target.value))}
            isRequired
          />
          <Input
            label="Holding Duration (Minutes)"
            type="number"
            value={duration}
            onChange={(e) => setDuration(Number(e.target.value))}
            isRequired
          />
          <Input
            label="Vacuum Pressure (Bar)"
            type="number"
            step="0.1"
            value={pressure}
            onChange={(e) => setPressure(Number(e.target.value))}
            isRequired
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
            Chemical Steam Indicator Strip Verification
          </label>
          <Select
            value={result}
            onChange={(e) => setResult(e.target.value as any)}
            options={[
              { value: 'Passed (Dark Black)', label: 'Passed (Strip turned 100% Dark Black)' },
              { value: 'Failed (Review Cycle)', label: 'Failed (Incomplete chemical reaction)' },
            ]}
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
            Instruments Included in Cycle
          </label>
          <textarea
            rows={2}
            value={instruments}
            onChange={(e) => setInstruments(e.target.value)}
            className="w-full text-xs text-stone-900 bg-white border border-[#E8DFC8] rounded-xl p-2.5 outline-none"
            required
          />
        </div>

        <Input
          label="Sanitization Supervisor Signature"
          value={supervisor}
          onChange={(e) => setSupervisor(e.target.value)}
          isRequired
        />

        <div className="pt-4 border-t border-[#F3EDE2] flex items-center justify-end gap-2">
          <Button type="button" variant="outline" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" size="sm" leftIcon={<ShieldCheck className="w-3.5 h-3.5" />}>
            Sign Off Autoclave Cycle
          </Button>
        </div>
      </form>
    </Modal>
  );
};
