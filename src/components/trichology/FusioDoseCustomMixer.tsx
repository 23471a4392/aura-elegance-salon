import React, { useState } from 'react';
import { FUSIO_DOSE_CATALOG, FusioDoseCombination } from '../../data/trichologyData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { formatINR } from '../../utils/formatters';
import {
  Sparkles,
  FlaskRound,
  CheckCircle2,
  Droplets,
  Layers,
  ArrowRight,
  ShieldCheck,
  Zap,
  Clock
} from 'lucide-react';

export interface FusioDoseCustomMixerProps {
  clientName?: string;
  onApplyPrescription?: (combination: FusioDoseCombination) => void;
}

export const FusioDoseCustomMixer: React.FC<FusioDoseCustomMixerProps> = ({
  clientName = 'Ananya Reddy',
  onApplyPrescription,
}) => {
  const [selectedCombination, setSelectedCombination] = useState<FusioDoseCombination>(FUSIO_DOSE_CATALOG[0]);
  const [isMixed, setIsMixed] = useState(false);

  const handleFuseVials = () => {
    setIsMixed(true);
    setTimeout(() => {
      onApplyPrescription?.(selectedCombination);
    }, 500);
  };

  return (
    <div className="space-y-6 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs text-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#F3EDE2]">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-serif font-bold text-xl text-stone-900 flex items-center gap-2">
              <FlaskRound className="w-5 h-5 text-[#8C2D4A]" />
              Kérastase Fusio-Dose™ Custom Vial Mixer & Homelab
            </h3>
            <Badge variant="gold" size="xs">
              Micro-Emulsion
            </Badge>
          </div>
          <p className="text-stone-500 mt-1">
            Bespoke backbar hair ritual: 4 Concentrés + 5 Boosters creating 20 tailor-made transformations for patron <strong>{clientName}</strong>.
          </p>
        </div>

        <div className="font-serif font-bold text-lg text-[#8C2D4A]">
          {formatINR(selectedCombination.priceINR)}
        </div>
      </div>

      {/* Preset Prescription Cards */}
      <div className="space-y-3">
        <h4 className="font-serif font-bold text-sm text-stone-900">
          Select Diagnostic Ritual Combination
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {FUSIO_DOSE_CATALOG.map((combo) => {
            const isSelected = selectedCombination.id === combo.id;

            return (
              <button
                type="button"
                key={combo.id}
                onClick={() => {
                  setSelectedCombination(combo);
                  setIsMixed(false);
                }}
                className={`p-4 rounded-2xl border text-left transition-all cursor-pointer space-y-3 ${
                  isSelected
                    ? 'bg-[#FAF7F2] border-[#8C2D4A] shadow-xs'
                    : 'bg-white border-[#E8DFC8] hover:border-stone-400'
                }`}
              >
                <div className="flex items-center justify-between">
                  <Badge variant={isSelected ? 'gold' : 'stone'} size="xs">
                    {combo.concentre.name.split(' ')[1]} + {combo.booster.name.split(' ')[1]}
                  </Badge>
                  <span className="font-mono font-bold text-xs text-stone-900">
                    {formatINR(combo.priceINR)}
                  </span>
                </div>

                <div className="space-y-2 text-[11px]">
                  <div>
                    <span className="text-stone-400 block text-[10px] uppercase font-bold">
                      Primary (Concentré 12ml):
                    </span>
                    <strong className="text-stone-800 block">{combo.concentre.primaryConcern}</strong>
                  </div>

                  <div>
                    <span className="text-stone-400 block text-[10px] uppercase font-bold">
                      Secondary (Booster 6ml):
                    </span>
                    <strong className="text-[#8C2D4A] block">{combo.booster.secondaryConcern}</strong>
                  </div>
                </div>

                <div className="pt-2 border-t border-[#E8DFC8]/60 text-[10px] text-stone-500 line-clamp-2">
                  Target: {combo.suitableHairType}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Molecular Infusion Visualizer & Protocol */}
      <div className="p-5 rounded-2xl bg-stone-900 text-white space-y-4 shadow-md">
        <div className="flex items-center justify-between border-b border-stone-800 pb-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#D4AF37]" />
            <span className="font-serif font-bold text-sm text-[#D4AF37]">
              Micro-Molecular Vial Fusion Chamber
            </span>
          </div>

          <Badge variant="stone" size="xs">
            Volume: 18ml Emulsion
          </Badge>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="p-3 rounded-xl bg-stone-800/90 border border-stone-700 space-y-1">
            <span className="text-[10px] text-stone-400 uppercase font-bold block">
              Step 1: Active Concentré (Base)
            </span>
            <strong className="text-white text-sm block">
              {selectedCombination.concentre.name}
            </strong>
            <p className="text-[11px] text-stone-300">
              Primary Target: {selectedCombination.concentre.primaryConcern}
            </p>
          </div>

          <div className="p-3 rounded-xl bg-stone-800/90 border border-stone-700 space-y-1">
            <span className="text-[10px] text-stone-400 uppercase font-bold block">
              Step 2: Screw-On Booster (Additive)
            </span>
            <strong className="text-[#D4AF37] text-sm block">
              {selectedCombination.booster.name}
            </strong>
            <p className="text-[11px] text-stone-300">
              Secondary Target: {selectedCombination.booster.secondaryConcern}
            </p>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-stone-800/60 border border-stone-700 space-y-1 text-[11px] text-stone-300">
          <strong className="text-white block font-sans">
            Salon Ritual Application Protocol:
          </strong>
          <p>{selectedCombination.infusionTechnique}</p>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-stone-800">
          <div className="flex items-center gap-2 text-[11px] text-stone-300">
            <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Recommended Session Frequency: Every {selectedCombination.recommendedFrequencyWeeks} Weeks</span>
          </div>

          <Button
            variant="gold"
            size="sm"
            leftIcon={<Zap className="w-4 h-4" />}
            onClick={handleFuseVials}
          >
            {isMixed ? 'Vial Emulsion Locked ✓' : 'Fuse & Dispense Cocktail'}
          </Button>
        </div>
      </div>
    </div>
  );
};
