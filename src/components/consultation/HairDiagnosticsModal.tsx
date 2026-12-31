import React, { useState } from 'react';
import { CustomerProfileDetailed } from '../../types/customer';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Button } from '../ui/Button';
import { Scissors } from 'lucide-react';

export interface HairDiagnosticsModalProps {
  isOpen: boolean;
  onClose: () => void;
  customer: CustomerProfileDetailed | null;
  onSaveDiagnostics: (updatedCustomer: CustomerProfileDetailed) => void;
}

export const HairDiagnosticsModal: React.FC<HairDiagnosticsModalProps> = ({
  isOpen,
  onClose,
  customer,
  onSaveDiagnostics,
}) => {
  if (!isOpen || !customer) return null;

  const [hairType, setHairType] = useState(customer.consultationProfile?.hairType || 'Wavy');
  const [scalpCondition, setScalpCondition] = useState(customer.consultationProfile?.scalpCondition || 'Normal');
  const [porosity, setPorosity] = useState(customer.consultationProfile?.hairPorosity || 'Medium');
  const [lastChemicalDate, setLastChemicalDate] = useState(customer.consultationProfile?.lastChemicalTreatmentDate || '2026-05-10');
  const [prescribedBrands, setPrescribedBrands] = useState(customer.consultationProfile?.preferredProductBrands?.join(', ') || 'Kérastase, Olaplex');
  const [specialistNotes, setSpecialistNotes] = useState('Prefers Dyson supersonic low heat diffuser. Avoid alcohol-heavy setting sprays.');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const updated: CustomerProfileDetailed = {
      ...customer,
      consultationProfile: {
        ...customer.consultationProfile,
        hairType: hairType as any,
        scalpCondition: scalpCondition as any,
        hairPorosity: porosity as any,
        lastChemicalTreatmentDate: lastChemicalDate,
        preferredProductBrands: prescribedBrands.split(',').map((s) => s.trim()).filter(Boolean),
        beauticianConsultationNotes: [
          specialistNotes,
          ...(customer.consultationProfile?.beauticianConsultationNotes || []),
        ],
        lastUpdated: new Date().toISOString().split('T')[0],
      },
    };

    onSaveDiagnostics(updated);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="md"
      title="Trichology & Scalp Diagnostics Assessment"
      subtitle={`Client: ${customer.name}`}
    >
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        <div className="grid grid-cols-2 gap-3">
          <Select
            label="Hair Fiber Texture"
            value={hairType}
            onChange={(e) => setHairType(e.target.value as any)}
            options={[
              { value: 'Straight', label: 'Type 1: Straight (Fine/Medium)' },
              { value: 'Wavy', label: 'Type 2: Wavy (2A/2B/2C)' },
              { value: 'Curly', label: 'Type 3: Curly (Loose to Tight Spirals)' },
              { value: 'Coily', label: 'Type 4: Coily / Kinky Afro' },
            ]}
          />

          <Select
            label="Scalp Health Condition"
            value={scalpCondition}
            onChange={(e) => setScalpCondition(e.target.value as any)}
            options={[
              { value: 'Normal', label: 'Normal Balanced Scalp' },
              { value: 'Dry', label: 'Dry / Flaky / Pruritic' },
              { value: 'Oily', label: 'Seborrheic Oily Scalp' },
              { value: 'Sensitive', label: 'Erythematous Sensitive Scalp' },
            ]}
          />

          <Select
            label="Cortical Porosity Test"
            value={porosity}
            onChange={(e) => setPorosity(e.target.value as any)}
            options={[
              { value: 'Low', label: 'Low Porosity (Tight Cuticles, Resistant)' },
              { value: 'Medium', label: 'Medium Porosity (Healthy, Moisture Retentive)' },
              { value: 'High', label: 'High Porosity (Damaged, Highly Absorbent)' },
            ]}
          />

          <Input
            label="Last Chemical Treatment Date"
            type="date"
            value={lastChemicalDate}
            onChange={(e) => setLastChemicalDate(e.target.value)}
          />
        </div>

        <Input
          label="Prescribed Professional At-Home Regimen Brands"
          value={prescribedBrands}
          onChange={(e) => setPrescribedBrands(e.target.value)}
          placeholder="e.g. Kérastase Bain Nutritive, Olaplex No. 3"
        />

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
            Master Stylist Technical Observations
          </label>
          <textarea
            rows={3}
            value={specialistNotes}
            onChange={(e) => setSpecialistNotes(e.target.value)}
            className="w-full text-xs text-stone-900 bg-white border border-[#E8DFC8] rounded-xl p-2.5 outline-none"
          />
        </div>

        <div className="pt-4 border-t border-[#F3EDE2] flex items-center justify-end gap-2">
          <Button type="button" variant="outline" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" size="sm" leftIcon={<Scissors className="w-3.5 h-3.5" />}>
            Save Hair Diagnostics
          </Button>
        </div>
      </form>
    </Modal>
  );
};
