import React, { useState } from 'react';
import { PODOLOGY_CONDITIONS, PodologyCondition } from '../../data/podologyData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { formatINR } from '../../utils/formatters';
import {
  Footprints,
  Sparkles,
  ShieldAlert,
  CheckCircle2,
  AlertTriangle,
  Stethoscope,
  Wrench,
  FileCheck
} from 'lucide-react';

export interface PodologyDiagnosticViewProps {
  clientName?: string;
  onApplyProtocol?: (condition: PodologyCondition) => void;
}

export const PodologyDiagnosticView: React.FC<PodologyDiagnosticViewProps> = ({
  clientName = 'Ananya Reddy',
  onApplyProtocol,
}) => {
  const [selectedCondition, setSelectedCondition] = useState<PodologyCondition>(PODOLOGY_CONDITIONS[0]);
  const [diabeticClearance, setDiabeticClearance] = useState<boolean>(true);
  const [autoclavedKitLot, setAutoclavedKitLot] = useState<string>('LOT-AUTOCLAVE-EURONDA-881');

  return (
    <div className="space-y-6 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs text-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#F3EDE2]">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-serif font-bold text-xl text-stone-900 flex items-center gap-2">
              <Footprints className="w-5 h-5 text-[#8C2D4A]" />
              Medical Podology & Corrective Foot Clinic
            </h3>
            <Badge variant="gold" size="xs">
              Hospital-Grade Asepsis
            </Badge>
          </div>
          <p className="text-stone-500 mt-1">
            Clinical podiatry treatments for ingrown toenails, deep heel rhagades fissures, and titanium spring braces for patron <strong>{clientName}</strong>.
          </p>
        </div>

        <div className="font-serif font-bold text-lg text-[#8C2D4A]">
          {formatINR(selectedCondition.standardChargeINR)}
        </div>
      </div>

      {/* Conditions Roster */}
      <div className="space-y-3">
        <h4 className="font-serif font-bold text-sm text-stone-900">
          Clinical Podology Assessment Roster
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {PODOLOGY_CONDITIONS.map((cond) => {
            const isSelected = selectedCondition.id === cond.id;

            return (
              <button
                type="button"
                key={cond.id}
                onClick={() => setSelectedCondition(cond)}
                className={`p-4 rounded-2xl border text-left transition-all cursor-pointer space-y-2 ${
                  isSelected
                    ? 'bg-[#FAF7F2] border-[#8C2D4A] shadow-xs'
                    : 'bg-white border-[#E8DFC8] hover:border-stone-400'
                }`}
              >
                <div className="flex items-center justify-between">
                  <Badge variant={cond.severityGrade.includes('III') ? 'danger' : 'warning'} size="xs">
                    {cond.severityGrade}
                  </Badge>
                  <span className="font-mono font-bold text-xs text-stone-900">
                    {formatINR(cond.standardChargeINR)}
                  </span>
                </div>

                <strong className="font-serif font-bold text-stone-900 text-sm block">
                  {cond.name}
                </strong>
                <span className="text-[10px] text-stone-500 italic block font-sans">
                  Latin: {cond.latinName}
                </span>

                <p className="text-stone-600 text-[11px] leading-relaxed">
                  {cond.treatmentProtocol}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Protocol Details & Sterile Instrumentation */}
      <div className="p-5 rounded-2xl bg-stone-900 text-white space-y-4 shadow-md">
        <div className="flex items-center justify-between border-b border-stone-800 pb-3">
          <div className="flex items-center gap-2">
            <Stethoscope className="w-5 h-5 text-[#D4AF37]" />
            <span className="font-serif font-bold text-sm text-[#D4AF37]">
              Corrective Protocol & Sterilization Verification
            </span>
          </div>

          <div className="flex items-center gap-2 text-[11px] font-mono text-stone-300">
            <span>Autoclave Kit:</span>
            <strong className="text-emerald-400">{autoclavedKitLot}</strong>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="p-3 rounded-xl bg-stone-800/90 border border-stone-700 space-y-1">
            <span className="text-[10px] text-stone-400 uppercase font-bold block">
              Required Surgical-Grade Instruments
            </span>
            <p className="text-stone-200 text-xs">
              {selectedCondition.recommendedInstrument}
            </p>
          </div>

          <div className="p-3 rounded-xl bg-stone-800/90 border border-stone-700 space-y-1">
            <span className="text-[10px] text-stone-400 uppercase font-bold block">
              Contraindications & Medical Red Flags
            </span>
            <ul className="list-disc pl-4 text-[11px] text-rose-300 space-y-0.5">
              {selectedCondition.contraindications.map((c, i) => (
                <li key={i}>{c}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Diabetic Foot Safeguard Toggle */}
        <div className="p-3 rounded-xl bg-stone-800/50 border border-stone-700 flex items-center justify-between">
          <label className="flex items-center gap-2 cursor-pointer font-bold text-stone-200 text-[11px]">
            <input
              type="checkbox"
              checked={diabeticClearance}
              onChange={(e) => setDiabeticClearance(e.target.checked)}
              className="rounded text-[#8C2D4A] focus:ring-0 cursor-pointer"
            />
            <span>Verified Normal Sensory Peripheral Neuropathy & Intact Micro-Capillary Refill</span>
          </label>

          <Button
            variant="gold"
            size="sm"
            leftIcon={<FileCheck className="w-4 h-4" />}
            onClick={() => {
              onApplyProtocol?.(selectedCondition);
              alert(`Podology treatment protocol added to ${clientName}'s ticket!`);
            }}
          >
            Authorize Clinical Protocol
          </Button>
        </div>
      </div>
    </div>
  );
};
