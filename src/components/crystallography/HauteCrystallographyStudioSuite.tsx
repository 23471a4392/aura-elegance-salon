import React, { useState } from 'react';
import { SwarovskiCrystalCatalogView } from './SwarovskiCrystalCatalogView';
import { BespokeNailJewelryComposerModal } from './BespokeNailJewelryComposerModal';
import { SAMPLE_CRYSTAL_DESIGNS, BespokeNailCrystalDesign } from '../../data/swarovskiData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { formatINR } from '../../utils/formatters';
import {
  Gem,
  Sparkles,
  Layers,
  Crown,
  Plus
} from 'lucide-react';

export const HauteCrystallographyStudioSuite: React.FC = () => {
  const [isComposerOpen, setIsComposerOpen] = useState(false);
  const [designs, setDesigns] = useState<BespokeNailCrystalDesign[]>(SAMPLE_CRYSTAL_DESIGNS);

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-stone-900 via-[#361928] to-[#611E3A] text-white shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-white/10 border border-white/20">
              <Gem className="w-5 h-5 text-[#D4AF37]" />
            </div>
            <span className="text-[11px] uppercase tracking-widest text-[#D4AF37] font-bold">
              Haute Bridal Nail Artistry & Crystallography
            </span>
          </div>
          <h2 className="font-serif text-2xl md:text-3xl font-bold">
            Swarovski Crystal & 3D Nail Jewelry Atelier
          </h2>
          <p className="text-stone-200 text-xs max-w-2xl leading-relaxed">
            Authentic Austrian Swarovski XIRIUS Rose 16-facet gemstones, claw settings, and 60-second UV hard resin curing for bridal receptions and fashion galas.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <Button
            variant="gold"
            size="md"
            leftIcon={<Plus className="w-4 h-4" />}
            onClick={() => setIsComposerOpen(true)}
          >
            Compose Crystal Cluster
          </Button>
        </div>
      </div>

      <SwarovskiCrystalCatalogView
        onOpenComposerModal={() => setIsComposerOpen(true)}
      />

      {/* Orders History */}
      <div className="p-6 rounded-2xl bg-white border border-[#E8DFC8] space-y-4 text-xs">
        <h3 className="font-serif font-bold text-lg text-stone-900 pb-3 border-b border-[#F3EDE2]">
          Active Nail Crystallography Placements
        </h3>

        <div className="space-y-3">
          {designs.map((d) => (
            <div
              key={d.designId}
              className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-xs text-[#8C2D4A]">
                    {d.designId}
                  </span>
                  <strong className="text-stone-900 text-xs font-serif font-bold">
                    {d.clientName}
                  </strong>
                  <Badge variant="purple" size="xs">
                    {d.nailShapeArchitecture}
                  </Badge>
                </div>
                <p className="text-[11px] text-stone-600">
                  Ring Size: <strong>{d.ringFingerSizeIndian}</strong> • Nail Architect: {d.masterNailArchitectName}
                </p>
              </div>

              <div className="flex items-center gap-4 text-right shrink-0">
                <div>
                  <span className="text-[9px] uppercase font-bold text-stone-400 block">Total Tariff</span>
                  <strong className="font-mono text-sm text-[#8C2D4A] font-bold">
                    {formatINR(d.totalPriceINR)}
                  </strong>
                </div>

                <Badge variant="success" size="xs" withDot>
                  Resin Cured Active
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </div>

      {isComposerOpen && (
        <BespokeNailJewelryComposerModal
          isOpen={isComposerOpen}
          onClose={() => setIsComposerOpen(false)}
          onDesignCreated={(rec) => setDesigns([rec, ...designs])}
        />
      )}
    </div>
  );
};
