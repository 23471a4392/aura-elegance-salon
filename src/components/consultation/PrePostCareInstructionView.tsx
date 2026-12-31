import React, { useState } from 'react';
import {
  AestheticTreatmentType,
  CONSENT_WAIVER_TEMPLATES
} from '../../data/consentWaiversData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  ShieldCheck,
  MessageSquare,
  Printer,
  Sparkles,
  Sun,
  Droplets,
  AlertCircle,
  CheckCircle2,
  Share2
} from 'lucide-react';

export interface PrePostCareInstructionViewProps {
  clientName?: string;
  clientPhone?: string;
}

export const PrePostCareInstructionView: React.FC<PrePostCareInstructionViewProps> = ({
  clientName = 'Ananya Reddy',
  clientPhone = '+91 98450 44321',
}) => {
  const [selectedTreatment, setSelectedTreatment] = useState<AestheticTreatmentType>('laser_hair_reduction');
  const template = CONSENT_WAIVER_TEMPLATES[selectedTreatment];

  const handleSendWhatsApp = () => {
    alert(`Aftercare instructions transmitted to ${clientPhone} via WhatsApp Business API!`);
  };

  return (
    <div className="space-y-6 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs text-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#F3EDE2]">
        <div>
          <h3 className="font-serif font-bold text-xl text-stone-900 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#8C2D4A]" />
            Clinical Pre-Care & Post-Procedure Aftercare Directives
          </h3>
          <p className="text-stone-500 mt-1">
            Standardized post-treatment instructions to prevent erythema, burns, and post-inflammatory hyperpigmentation.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="gold"
            size="sm"
            leftIcon={<MessageSquare className="w-4 h-4 text-emerald-800" />}
            onClick={handleSendWhatsApp}
          >
            Dispatch to Client WhatsApp
          </Button>

          <Button
            variant="outline"
            size="sm"
            leftIcon={<Printer className="w-4 h-4" />}
            onClick={() => window.print()}
          >
            Print Guide
          </Button>
        </div>
      </div>

      {/* Treatment Type Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {[
          { id: 'laser_hair_reduction', label: 'Diode Laser Hair Reduction' },
          { id: 'chemical_peel', label: 'Dermal Chemical Peels' },
          { id: 'hydrafacial_medical', label: 'HydraFacial MD Platinum' },
          { id: 'hair_botox_chemical_relaxer', label: 'Cysteine / Hair Smoothing' },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => setSelectedTreatment(item.id as any)}
            className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer whitespace-nowrap ${
              selectedTreatment === item.id
                ? 'bg-[#8C2D4A] text-white shadow-2xs'
                : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Instructions Split Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Pre-Care Protocol Card */}
        <div className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-4">
          <div className="flex items-center justify-between border-b border-[#E8DFC8] pb-2">
            <span className="font-serif font-bold text-sm text-stone-900 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#8C2D4A]" />
              Mandatory Pre-Treatment Preparation
            </span>
            <Badge variant="stone" size="xs">
              48h to 24h Prior
            </Badge>
          </div>

          <div className="space-y-3 text-[11px] text-stone-700">
            {template.mandatoryPreCare.map((item, idx) => (
              <div key={idx} className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-white border border-[#E8DFC8] text-stone-700 font-bold flex items-center justify-center shrink-0 text-[10px]">
                  {idx + 1}
                </span>
                <p className="pt-0.5 leading-relaxed">{item}</p>
              </div>
            ))}
          </div>

          <div className="p-3 rounded-xl bg-white border border-[#E8DFC8] text-[10px] text-stone-500 italic">
            Note: Non-compliance with pre-shaving or active retinoid discontinuation may require rescheduling of your laser or peel session.
          </div>
        </div>

        {/* Post-Care Protocol Card */}
        <div className="p-5 rounded-2xl bg-amber-50/50 border border-amber-200/80 space-y-4">
          <div className="flex items-center justify-between border-b border-amber-200/60 pb-2">
            <span className="font-serif font-bold text-sm text-amber-950 flex items-center gap-1.5">
              <Sun className="w-4 h-4 text-[#D4AF37]" />
              Post-Procedure Recovery & Dermal Barrier Care
            </span>
            <Badge variant="gold" size="xs">
              Day 1 to Day 7
            </Badge>
          </div>

          <div className="space-y-3 text-[11px] text-stone-800">
            {template.mandatoryPostCare.map((item, idx) => (
              <div key={idx} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <p className="leading-relaxed">{item}</p>
              </div>
            ))}
          </div>

          <div className="p-3 rounded-xl bg-white border border-amber-200 text-[11px] text-amber-900 space-y-1">
            <strong className="block">Emergency Clinical Line:</strong>
            <p className="text-[10px] text-stone-600">
              If unexpected swelling or persistent discomfort occurs beyond 24 hours, contact Aura Clinical Concierge at <strong>+91 80 4910 8800</strong>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
