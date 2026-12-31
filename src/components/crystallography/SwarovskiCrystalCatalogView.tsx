import React, { useState } from 'react';
import { MASTER_SWAROVSKI_CRYSTALS, SwarovskiCrystalSku } from '../../data/swarovskiData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { formatINR } from '../../utils/formatters';
import {
  Gem,
  Sparkles,
  CheckCircle2,
  Layers,
  Flame,
  Plus
} from 'lucide-react';

export interface SwarovskiCrystalCatalogViewProps {
  onOpenComposerModal?: () => void;
}

export const SwarovskiCrystalCatalogView: React.FC<SwarovskiCrystalCatalogViewProps> = ({
  onOpenComposerModal,
}) => {
  const [crystals, setCrystals] = useState<SwarovskiCrystalSku[]>(MASTER_SWAROVSKI_CRYSTALS);

  return (
    <div className="space-y-6 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs text-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#F3EDE2]">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-serif font-bold text-xl text-stone-900 flex items-center gap-2">
              <Gem className="w-5 h-5 text-[#8C2D4A]" />
              Haute Swarovski Crystallography & Nail Jewelry Vault
            </h3>
            <Badge variant="gold" size="xs">
              Wattens Austria Certified
            </Badge>
          </div>
          <p className="text-stone-500 mt-1">
            Precision 16-facet XIRIUS star-cut flatback crystals, navette marquise gemstones, and LED hard resin structural adhesion.
          </p>
        </div>

        <Button
          variant="gold"
          size="sm"
          leftIcon={<Plus className="w-4 h-4" />}
          onClick={onOpenComposerModal}
        >
          Compose Bespoke Nail Jewelry
        </Button>
      </div>

      {/* Crystal Skus Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {crystals.map((cryst) => (
          <div
            key={cryst.crystalId}
            className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-3 flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono font-bold text-xs text-[#8C2D4A]">
                  {cryst.skuCode}
                </span>
                <Badge variant="purple" size="xs">
                  {cryst.colorEffect}
                </Badge>
              </div>

              <strong className="font-serif text-sm text-stone-900 block font-bold leading-snug">
                {cryst.crystalName}
              </strong>

              <div className="space-y-1 text-[11px] text-stone-600">
                <p>Geometry: <strong>{cryst.cutType}</strong></p>
                <p>Diameter: <strong>{cryst.sizeMm} mm</strong></p>
                <p className="text-[10px] text-stone-400">
                  Adhesion: {cryst.adhesionCureProtocol}
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-[#E8DFC8]/60 flex items-center justify-between">
              <div>
                <span className="text-[9px] uppercase font-bold text-stone-400 block">Tariff</span>
                <strong className="font-mono text-sm text-[#8C2D4A] font-bold">
                  {formatINR(cryst.pricePerUnitINR)} / stone
                </strong>
              </div>

              <span className="font-mono text-[10px] text-emerald-700 font-bold">
                {cryst.stockOnHandUnits} in Vault
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
