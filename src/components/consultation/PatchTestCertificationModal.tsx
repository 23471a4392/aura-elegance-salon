import React, { useState } from 'react';
import { PatchTestCertificationRecord } from '../../types/customer';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Button } from '../ui/Button';
import { ShieldCheck } from 'lucide-react';

export interface PatchTestCertificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  customerName?: string;
  defaultSpecialistName?: string;
  onSavePatchTest: (record: PatchTestCertificationRecord) => void;
}

export const PatchTestCertificationModal: React.FC<PatchTestCertificationModalProps> = ({
  isOpen,
  onClose,
  customerName = 'Ananya Deshmukh',
  defaultSpecialistName = 'Dr. Priya Sharma',
  onSavePatchTest,
}) => {
  if (!isOpen) return null;

  const [treatmentName, setTreatmentName] = useState('French Balayage Clay Bleach & Dialight Gloss');
  const [productUsed, setProductUsed] = useState("L'Oréal Blond Studio Multi-Techniques Powder + 20 Vol (Batch LOT-BS-991)");
  const [testedArea, setTestedArea] = useState('Behind Left Ear (Post-Auricular)');
  const [result, setResult] = useState<'Negative (Safe)' | 'Positive (Reaction Observed)' | 'Pending Verification'>('Negative (Safe)');
  const [specialist, setSpecialist] = useState(defaultSpecialistName);
  const [notes, setNotes] = useState('Zero erythema, edema, or pruritus observed after 48-hour clinical inspection.');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const record: PatchTestCertificationRecord = {
      id: `pt-${Date.now()}`,
      treatmentName,
      productUsed,
      testedArea,
      dateTested: new Date().toISOString().split('T')[0],
      administeredBySpecialistId: 'u-spec-current',
      administeredBySpecialistName: specialist,
      result,
      notes,
      validUntil: new Date(Date.now() + 180 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    };

    onSavePatchTest(record);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="md"
      title="Certify Clinical Patch Test Record"
      subtitle={`Safety protocol verification for ${customerName}`}
    >
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        <Input
          label="Treatment / Chemical Procedure"
          value={treatmentName}
          onChange={(e) => setTreatmentName(e.target.value)}
          isRequired
        />

        <Input
          label="Exact Chemical Formula & Batch Number"
          value={productUsed}
          onChange={(e) => setProductUsed(e.target.value)}
          isRequired
        />

        <div className="grid grid-cols-2 gap-3">
          <Select
            label="Anatomical Test Site"
            value={testedArea}
            onChange={(e) => setTestedArea(e.target.value)}
            options={[
              { value: 'Behind Left Ear (Post-Auricular)', label: 'Behind Left Ear' },
              { value: 'Behind Right Ear (Post-Auricular)', label: 'Behind Right Ear' },
              { value: 'Inner Forearm Fossa', label: 'Inner Forearm Fossa' },
            ]}
          />

          <Select
            label="Clinical Outcome"
            value={result}
            onChange={(e) => setResult(e.target.value as any)}
            options={[
              { value: 'Negative (Safe)', label: 'Negative / Safe (Zero Erythema)' },
              { value: 'Positive (Reaction Observed)', label: 'Positive / Allergic (Do Not Proceed)' },
              { value: 'Pending Verification', label: 'Pending 48h Inspection' },
            ]}
          />
        </div>

        <Input
          label="Administering Specialist / Clinician"
          value={specialist}
          onChange={(e) => setSpecialist(e.target.value)}
          isRequired
        />

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
            Clinical Observations & Skin Reaction Inspection
          </label>
          <textarea
            rows={2}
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
          <Button type="submit" variant="primary" size="sm" leftIcon={<ShieldCheck className="w-3.5 h-3.5" />}>
            Issue Certified Patch Test Certificate
          </Button>
        </div>
      </form>
    </Modal>
  );
};
