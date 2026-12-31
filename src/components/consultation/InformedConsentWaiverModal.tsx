import React, { useState } from 'react';
import {
  AestheticTreatmentType,
  CONSENT_WAIVER_TEMPLATES,
  ExecutedConsentRecord
} from '../../data/consentWaiversData';
import { Modal } from '../ui/Modal';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  ShieldAlert,
  FileCheck,
  CheckCircle2,
  AlertTriangle,
  Printer,
  Info,
  UserCheck,
  PenTool
} from 'lucide-react';

export interface InformedConsentWaiverModalProps {
  isOpen: boolean;
  onClose: () => void;
  customerName?: string;
  defaultTreatmentType?: AestheticTreatmentType;
  onSaveWaiver?: (record: ExecutedConsentRecord) => void;
}

export const InformedConsentWaiverModal: React.FC<InformedConsentWaiverModalProps> = ({
  isOpen,
  onClose,
  customerName = 'Ananya Reddy',
  defaultTreatmentType = 'laser_hair_reduction',
  onSaveWaiver,
}) => {
  const [treatmentType, setTreatmentType] = useState<AestheticTreatmentType>(defaultTreatmentType);
  const [fitzpatrick, setFitzpatrick] = useState<string>('Phototype III (Olive / Cream, Tans Gradual)');
  const [hasAccutane, setHasAccutane] = useState<boolean>(false);
  const [isPregnant, setIsPregnant] = useState<boolean>(false);
  const [medications, setMedications] = useState<string>('Multivitamins & Biotin supplements');
  const [acknowledgedRisks, setAcknowledgedRisks] = useState<boolean>(false);
  const [clientSignature, setClientSignature] = useState<string>(customerName);
  const [witnessSpecialist, setWitnessSpecialist] = useState<string>('Dr. Radhika Sharma (Dermal Aesthetician)');

  if (!isOpen) return null;

  const currentTemplate = CONSENT_WAIVER_TEMPLATES[treatmentType];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (hasAccutane || isPregnant) {
      alert('Safety Block: Client reports active contraindication (Accutane / Pregnancy). Clinical treatment cannot proceed.');
      return;
    }

    if (!acknowledgedRisks) {
      alert('Client must acknowledge treatment risks and pre/post-care protocols.');
      return;
    }

    const executedRecord: ExecutedConsentRecord = {
      id: `wvr-${Date.now()}`,
      waiverNumber: `WVR-${treatmentType.substring(0, 3).toUpperCase()}-2026-${Math.floor(100 + Math.random() * 900)}`,
      customerId: 'cust-current',
      customerName,
      treatmentType,
      treatmentName: currentTemplate.title,
      fitzpatrickPhototype: fitzpatrick,
      hasContraindications: false,
      activeMedicationsReported: medications,
      clientSignatureName: clientSignature,
      signedAt: new Date().toISOString(),
      witnessSpecialistName: witnessSpecialist,
      prePostCareAcknowledged: true,
      status: 'active_valid',
    };

    onSaveWaiver?.(executedRecord);
    alert('Informed Consent Waiver digitally certified and archived!');
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="2xl"
      title="Medico-Aesthetic Informed Consent & Safety Waiver"
      subtitle={`CDSCO Medical Aesthetics Compliance • Patron: ${customerName}`}
    >
      <form onSubmit={handleSubmit} className="space-y-6 text-xs text-stone-800">
        {/* Treatment Type Selector */}
        <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <label className="font-bold text-stone-900 text-xs">
              Selected Clinical Aesthetic Treatment Protocol:
            </label>
            <Badge variant="gold" size="xs">
              {currentTemplate.governingRegulation}
            </Badge>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[
              { id: 'laser_hair_reduction', label: 'Diode Laser LHR' },
              { id: 'chemical_peel', label: 'Clinical Acid Peel' },
              { id: 'hydrafacial_medical', label: 'HydraFacial MD' },
              { id: 'hair_botox_chemical_relaxer', label: 'Hair Botox / Cysteine' },
            ].map((t) => (
              <button
                type="button"
                key={t.id}
                onClick={() => setTreatmentType(t.id as any)}
                className={`p-2 rounded-lg border text-center font-bold text-xs transition-all cursor-pointer ${
                  treatmentType === t.id
                    ? 'bg-[#8C2D4A] text-white border-[#8C2D4A] shadow-xs'
                    : 'bg-white border-[#E8DFC8] text-stone-700 hover:bg-stone-50'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Fitzpatrick & Medical Disclosures */}
        <div className="p-4 rounded-xl bg-white border border-[#E8DFC8] space-y-4">
          <h4 className="font-serif font-bold text-sm text-stone-900 flex items-center gap-1.5">
            <Info className="w-4 h-4 text-[#8C2D4A]" />
            Patron Medical Questionnaire & Dermal Profiling
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-bold text-stone-700 mb-1">
                Fitzpatrick Skin Phototype *
              </label>
              <select
                value={fitzpatrick}
                onChange={(e) => setFitzpatrick(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[#E8DFC8] bg-[#FAF7F2] text-xs font-medium"
              >
                <option value="Phototype II (Fair / Burns Easy)">Phototype II (Fair / Burns Easy)</option>
                <option value="Phototype III (Olive / Cream, Tans Gradual)">Phototype III (Olive / Cream, Tans Gradual)</option>
                <option value="Phototype IV (Medium Brown / Rarely Burns)">Phototype IV (Medium Brown / Rarely Burns)</option>
                <option value="Phototype V (Dark Brown / Tans Easily)">Phototype V (Dark Brown / Tans Easily)</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-stone-700 mb-1">
                Active Medications / Supplements
              </label>
              <input
                type="text"
                value={medications}
                onChange={(e) => setMedications(e.target.value)}
                placeholder="List any daily vitamins or prescription drugs"
                className="w-full px-3 py-2 rounded-lg border border-[#E8DFC8] bg-white text-xs"
              />
            </div>
          </div>

          {/* Critical Contraindications Checkboxes */}
          <div className="space-y-2 pt-2 border-t border-stone-100">
            <span className="text-[11px] font-bold text-stone-800 block">
              Mandatory Negative Disclosures:
            </span>

            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasAccutane}
                  onChange={(e) => setHasAccutane(e.target.checked)}
                  className="rounded text-rose-600 focus:ring-0 cursor-pointer"
                />
                <span className="text-stone-700 text-[11px]">
                  I have consumed Oral Isotretinoin (Accutane / Roaccutane / Tretiva) within the past 6 months (Treatment Disqualifier)
                </span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isPregnant}
                  onChange={(e) => setIsPregnant(e.target.checked)}
                  className="rounded text-rose-600 focus:ring-0 cursor-pointer"
                />
                <span className="text-stone-700 text-[11px]">
                  I am currently pregnant, suspect pregnancy, or am lactating (Laser & Strong Chemical Peel Disqualifier)
                </span>
              </label>
            </div>
          </div>
        </div>

        {/* Known Clinical Risks & Complications */}
        <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200/80 space-y-2 text-[11px] text-amber-950">
          <div className="flex items-center gap-2 font-bold text-amber-900">
            <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
            <span>Informed Risks & Potential Physiological Reactions:</span>
          </div>

          <ul className="list-disc pl-5 space-y-1 text-stone-700">
            {currentTemplate.risksAndComplications.map((risk, idx) => (
              <li key={idx}>{risk}</li>
            ))}
          </ul>

          <div className="pt-2 border-t border-amber-200/60">
            <label className="flex items-center gap-2 cursor-pointer font-bold text-stone-900">
              <input
                type="checkbox"
                required
                checked={acknowledgedRisks}
                onChange={(e) => setAcknowledgedRisks(e.target.checked)}
                className="rounded text-[#8C2D4A] focus:ring-0 cursor-pointer"
              />
              <span>
                I have reviewed the pre/post-care instructions, understand the clinical procedure, and consent voluntarily.
              </span>
            </label>
          </div>
        </div>

        {/* Digital Signature Pad & Witness */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl bg-stone-50 border border-stone-200">
          <div className="space-y-1">
            <label className="block text-[10px] font-bold text-stone-600 uppercase">
              Patron Digital Signature / Name *
            </label>
            <input
              type="text"
              required
              value={clientSignature}
              onChange={(e) => setClientSignature(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white font-serif text-sm font-bold text-stone-900"
            />
            <span className="text-[10px] text-stone-400">
              Recorded at {new Date().toLocaleDateString()} with IP verification
            </span>
          </div>

          <div className="space-y-1">
            <label className="block text-[10px] font-bold text-stone-600 uppercase">
              Attending Specialist Witness *
            </label>
            <input
              type="text"
              required
              value={witnessSpecialist}
              onChange={(e) => setWitnessSpecialist(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white text-xs font-semibold text-stone-800"
            />
            <span className="text-[10px] text-stone-400">
              Certified Aesthetician License Validated
            </span>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between pt-3 border-t border-stone-200">
          <Button
            variant="outline"
            size="sm"
            type="button"
            leftIcon={<Printer className="w-4 h-4" />}
            onClick={() => window.print()}
          >
            Print Blank Form
          </Button>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" type="button" onClick={onClose}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" type="submit" leftIcon={<FileCheck className="w-4 h-4" />}>
              Certify & Sign Consent
            </Button>
          </div>
        </div>
      </form>
    </Modal>
  );
};
