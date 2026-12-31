import React, { useState } from 'react';
import { AcousticDecibelSensorView } from './AcousticDecibelSensorView';
import { KashmiriCarpetCareModal } from './KashmiriCarpetCareModal';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  Volume2,
  Sparkles,
  Layers,
  ShieldCheck
} from 'lucide-react';

export const SanctuaryAcousticsMaintenanceSuite: React.FC = () => {
  const [isCarpetModalOpen, setIsCarpetModalOpen] = useState(false);

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-stone-900 via-[#1C2836] to-[#2B3F54] text-white shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-white/10 border border-white/20">
              <Volume2 className="w-5 h-5 text-[#D4AF37]" />
            </div>
            <span className="text-[11px] uppercase tracking-widest text-[#D4AF37] font-bold">
              Architectural Soundscapes & Acoustics
            </span>
          </div>
          <h2 className="font-serif text-2xl md:text-3xl font-bold">
            Sanctuary Acoustic Telemetry & Heirloom Silk Rug Suite
          </h2>
          <p className="text-stone-200 text-xs max-w-2xl leading-relaxed">
            Decibel (dB) SPL telemetry, RT60 &lt; 0.50s sound dampening, motorized acoustic fabric baffles, and 1200 KPSI hand-knotted Kashmiri mulberry silk carpet care.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <Button
            variant="gold"
            size="md"
            leftIcon={<Sparkles className="w-4 h-4" />}
            onClick={() => setIsCarpetModalOpen(true)}
          >
            Kashmiri Rug Care
          </Button>
        </div>
      </div>

      <AcousticDecibelSensorView
        onOpenCarpetModal={() => setIsCarpetModalOpen(true)}
      />

      {isCarpetModalOpen && (
        <KashmiriCarpetCareModal
          isOpen={isCarpetModalOpen}
          onClose={() => setIsCarpetModalOpen(false)}
        />
      )}
    </div>
  );
};
