import React, { useState } from 'react';
import { ScalpMicrobiomeEquilibriumView } from './ScalpMicrobiomeEquilibriumView';
import { PhototrichogramDensityAnalyzerModal } from './PhototrichogramDensityAnalyzerModal';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  Microscope,
  Activity,
  Sparkles,
  Droplets,
  Plus
} from 'lucide-react';

export const ClinicalMicrobiomeTrichogramSuite: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-stone-900 via-[#1C2C24] to-[#254233] text-white shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-white/10 border border-white/20">
              <Microscope className="w-5 h-5 text-[#D4AF37]" />
            </div>
            <span className="text-[11px] uppercase tracking-widest text-[#D4AF37] font-bold">
              Clinical Trichology & Scalp Biology
            </span>
          </div>
          <h2 className="font-serif text-2xl md:text-3xl font-bold">
            Scalp Microbiome & Phototrichogram Laboratory
          </h2>
          <p className="text-stone-200 text-xs max-w-2xl leading-relaxed">
            16S rRNA scalp microbiome genomic profiling, Malassezia fungal balance, and Canfield epiluminescence phototrichogram follicular density tracking.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <Button
            variant="gold"
            size="md"
            leftIcon={<Activity className="w-4 h-4" />}
            onClick={() => setIsModalOpen(true)}
          >
            Digital Phototrichogram
          </Button>
        </div>
      </div>

      <ScalpMicrobiomeEquilibriumView
        onOpenPhototrichogramModal={() => setIsModalOpen(true)}
      />

      {isModalOpen && (
        <PhototrichogramDensityAnalyzerModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </div>
  );
};
