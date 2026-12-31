import React, { useState } from 'react';
import { SAMPLE_MICROBIOME_PROFILES, ScalpMicrobiomeProfile } from '../../data/microbiomeData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  Activity,
  Sparkles,
  Droplets,
  CheckCircle2,
  AlertTriangle,
  Microscope,
  Plus
} from 'lucide-react';

export interface ScalpMicrobiomeEquilibriumViewProps {
  onOpenPhototrichogramModal?: () => void;
}

export const ScalpMicrobiomeEquilibriumView: React.FC<ScalpMicrobiomeEquilibriumViewProps> = ({
  onOpenPhototrichogramModal,
}) => {
  const [profiles, setProfiles] = useState<ScalpMicrobiomeProfile[]>(SAMPLE_MICROBIOME_PROFILES);
  const [selectedProfile, setSelectedProfile] = useState<ScalpMicrobiomeProfile>(profiles[0]);

  return (
    <div className="space-y-6 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs text-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#F3EDE2]">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-serif font-bold text-xl text-stone-900 flex items-center gap-2">
              <Microscope className="w-5 h-5 text-[#8C2D4A]" />
              Clinical Scalp Microbiome & Bacterial/Fungal Equilibrium Console
            </h3>
            <Badge variant="gold" size="xs">
              16S rRNA Genomic Assay
            </Badge>
          </div>
          <p className="text-stone-500 mt-1">
            Real-time balancing of Malassezia restricta, Cutibacterium acnes, and epidermal lipid PPM to permanently eradicate dry and oily flaking.
          </p>
        </div>

        <Button
          variant="gold"
          size="sm"
          leftIcon={<Activity className="w-4 h-4" />}
          onClick={onOpenPhototrichogramModal}
        >
          Phototrichogram Follicle Density
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        {/* Profile Selector */}
        <div className="space-y-3">
          <span className="font-serif font-bold text-sm text-stone-900 block">
            Recent Patron Microbiome Assays
          </span>

          <div className="space-y-2.5">
            {profiles.map((p) => {
              const isSelected = selectedProfile.sampleId === p.sampleId;

              return (
                <div
                  key={p.sampleId}
                  onClick={() => setSelectedProfile(p)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all space-y-2 ${
                    isSelected
                      ? 'bg-[#FAF7F2] border-[#8C2D4A] ring-1 ring-[#8C2D4A] shadow-xs'
                      : 'bg-white border-[#E8DFC8] hover:bg-stone-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-bold text-[#8C2D4A]">{p.sampleId}</span>
                    <Badge
                      variant={
                        p.dysbiosisIndexStatus === 'Equilibrium Homoeostasis'
                          ? 'success'
                          : 'warning'
                      }
                      size="xs"
                      withDot
                    >
                      {p.dysbiosisIndexStatus}
                    </Badge>
                  </div>

                  <strong className="text-stone-900 block font-bold text-xs">
                    {p.clientName}
                  </strong>
                  <span className="text-[10px] text-stone-400 font-mono block">
                    Sampled: {p.testedAtDate} • Sebum Lipid: {p.scalpSebumLipidPpm} PPM
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Species Breakdown Graph */}
        <div className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-4">
          <div className="flex items-center justify-between border-b border-[#E8DFC8] pb-2">
            <strong className="font-serif text-sm text-stone-900 block">
              {selectedProfile.clientName} — Species Ratios
            </strong>
            <span className="font-mono text-[10px] text-stone-500">
              Sebum: {selectedProfile.scalpSebumLipidPpm} PPM
            </span>
          </div>

          {/* Bar 1: Malassezia */}
          <div className="space-y-1">
            <div className="flex justify-between text-[11px]">
              <span className="text-stone-700">Malassezia restricta (Fungal)</span>
              <strong className="font-mono text-[#8C2D4A] font-bold">
                {selectedProfile.malasseziaRestrictaFungalPercent}%
              </strong>
            </div>
            <div className="w-full bg-stone-200 h-2 rounded-full overflow-hidden">
              <div
                className="bg-[#8C2D4A] h-full rounded-full"
                style={{ width: `${selectedProfile.malasseziaRestrictaFungalPercent}%` }}
              />
            </div>
            <span className="text-[9px] text-stone-400">Target Range: &lt; 25% (Controlled)</span>
          </div>

          {/* Bar 2: Cutibacterium */}
          <div className="space-y-1">
            <div className="flex justify-between text-[11px]">
              <span className="text-stone-700">Cutibacterium acnes (Commensal Bacteria)</span>
              <strong className="font-mono text-emerald-700 font-bold">
                {selectedProfile.cutibacteriumAcnesBacterialPercent}%
              </strong>
            </div>
            <div className="w-full bg-stone-200 h-2 rounded-full overflow-hidden">
              <div
                className="bg-emerald-600 h-full rounded-full"
                style={{ width: `${selectedProfile.cutibacteriumAcnesBacterialPercent}%` }}
              />
            </div>
            <span className="text-[9px] text-stone-400">Target Range: 45 - 60% (Optimal)</span>
          </div>

          {/* Bar 3: Staphylococcus */}
          <div className="space-y-1">
            <div className="flex justify-between text-[11px]">
              <span className="text-stone-700">Staphylococcus epidermidis (Protective)</span>
              <strong className="font-mono text-blue-700 font-bold">
                {selectedProfile.staphylococcusEpidermidisPercent}%
              </strong>
            </div>
            <div className="w-full bg-stone-200 h-2 rounded-full overflow-hidden">
              <div
                className="bg-blue-600 h-full rounded-full"
                style={{ width: `${selectedProfile.staphylococcusEpidermidisPercent}%` }}
              />
            </div>
            <span className="text-[9px] text-stone-400">Target Range: 20 - 35% (Healthy Barrier)</span>
          </div>
        </div>
      </div>
    </div>
  );
};
