import React, { useState } from 'react';
import { CustomerProfileDetailed } from '../../types/customer';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Button } from '../ui/Button';
import { Sparkles, ShieldCheck, CheckCircle2 } from 'lucide-react';

export interface ConsultationIntakeModalProps {
  isOpen: boolean;
  onClose: () => void;
  customer: CustomerProfileDetailed | null;
  onSaveConsultation: (updatedCustomer: CustomerProfileDetailed) => void;
}

export const ConsultationIntakeModal: React.FC<ConsultationIntakeModalProps> = ({
  isOpen,
  onClose,
  customer,
  onSaveConsultation,
}) => {
  if (!isOpen || !customer) return null;

  const [skinType, setSkinType] = useState(customer.consultationProfile?.skinType || 'Combination');
  const [fitzpatrickScale, setFitzpatrickScale] = useState('Type IV - Mediterranean / Olive / Light Brown (Burns minimally, tans easily)');
  const [concerns, setConcerns] = useState(customer.consultationProfile?.primarySkinConcerns?.join(', ') || 'Sun Tan, T-Zone Congestion');
  const [allergies, setAllergies] = useState(customer.consultationProfile?.allergies?.join(', ') || '');
  const [contraindications, setContraindications] = useState('Avoid strong TCA chemical peels without prior 48h patch test');
  const [signatureName, setSignatureName] = useState(customer.name);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const updated: CustomerProfileDetailed = {
      ...customer,
      consultationProfile: {
        ...customer.consultationProfile,
        skinType: skinType as any,
        primarySkinConcerns: concerns.split(',').map((s) => s.trim()).filter(Boolean),
        allergies: allergies.split(',').map((s) => s.trim()).filter(Boolean),
        contraindications: contraindications.split(',').map((s) => s.trim()).filter(Boolean),
        lastUpdated: new Date().toISOString().split('T')[0],
      },
    };

    onSaveConsultation(updated);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="lg"
      title="Clinical Dermal Consultation & Aesthetics Intake"
      subtitle={`Guest: ${customer.name} (${customer.id})`}
    >
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Select
            label="Dermal Skin Phototype"
            value={skinType}
            onChange={(e) => setSkinType(e.target.value as any)}
            options={[
              { value: 'Normal', label: 'Normal / Eudermic' },
              { value: 'Dry', label: 'Dry / Alipidic / Dehydrated' },
              { value: 'Oily', label: 'Oily / Sebum-Prone' },
              { value: 'Combination', label: 'Combination (Oily T-Zone)' },
              { value: 'Sensitive', label: 'Sensitive / Reactive Erythema' },
              { value: 'Acne-Prone', label: 'Acne-Prone / Comedonal' },
              { value: 'Mature', label: 'Mature / Photo-Aged' },
            ]}
          />

          <Select
            label="Fitzpatrick Skin Phototype Scale"
            value={fitzpatrickScale}
            onChange={(e) => setFitzpatrickScale(e.target.value)}
            options={[
              { value: 'Type III', label: 'Type III - Light Brown (Burns moderately, tans gradually)' },
              { value: 'Type IV', label: 'Type IV - Olive / Moderate Brown (Burns minimally, tans well)' },
              { value: 'Type V', label: 'Type V - Deep Brown (Rarely burns, tans profusely)' },
              { value: 'Type VI', label: 'Type VI - Deeply Pigmented Dark (Never burns)' },
            ]}
          />
        </div>

        <Input
          label="Primary Skin Concerns (comma separated)"
          value={concerns}
          onChange={(e) => setConcerns(e.target.value)}
          placeholder="e.g. Hyperpigmentation, Dehydration, Pores"
          isRequired
        />

        <Input
          label="Documented Clinical Allergies / Fragrance Sensitivities"
          value={allergies}
          onChange={(e) => setAllergies(e.target.value)}
          placeholder="e.g. Shellfish (Glucosamine), Ammonia, Nickel"
        />

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
            Clinical Contraindications & Specialist Advisory
          </label>
          <textarea
            rows={2}
            value={contraindications}
            onChange={(e) => setContraindications(e.target.value)}
            className="w-full text-xs text-stone-900 bg-white border border-[#E8DFC8] rounded-xl p-2.5 outline-none"
          />
        </div>

        <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200/80 text-amber-900 space-y-2">
          <div className="flex items-center gap-2 font-bold">
            <ShieldCheck className="w-4 h-4 text-amber-700 shrink-0" />
            <span>Client Treatment Informed Consent Waiver</span>
          </div>
          <p className="text-[11px] leading-relaxed">
            I confirm that all health history, medical allergies, and current medications (including Retin-A / Accutane) disclosed above are accurate. I understand that a 24-hour patch test is mandatory prior to chemical peeling or hair bleaching.
          </p>
          <Input
            label="Digital Consent Signature (Type Full Legal Name)"
            value={signatureName}
            onChange={(e) => setSignatureName(e.target.value)}
            isRequired
          />
        </div>

        <div className="pt-4 border-t border-[#F3EDE2] flex items-center justify-end gap-2">
          <Button type="button" variant="outline" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" size="sm">
            Save Diagnostic Record
          </Button>
        </div>
      </form>
    </Modal>
  );
};
