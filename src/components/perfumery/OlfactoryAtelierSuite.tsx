import React, { useState } from 'react';
import { FragrancePyramidCompounder } from './FragrancePyramidCompounder';
import { HairMistFormulationConsole } from './HairMistFormulationConsole';
import { SAMPLE_FRAGRANCE_DOSSIERS } from '../../data/perfumeryData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { formatINR } from '../../utils/formatters';
import {
  Sparkles,
  Droplets,
  Crown,
  Heart,
  Flame,
  FileCheck
} from 'lucide-react';

export const OlfactoryAtelierSuite: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'bespoke' | 'hairmist' | 'archive'>('bespoke');

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-stone-900 via-[#391E25] to-[#731E35] text-white shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-white/10 border border-white/20">
              <Crown className="w-5 h-5 text-[#D4AF37]" />
            </div>
            <span className="text-[11px] uppercase tracking-widest text-[#D4AF37] font-bold">
              Haute Parfumerie & Olfactory Bar
            </span>
          </div>
          <h2 className="font-serif text-2xl md:text-3xl font-bold">
            Aura Bespoke Perfumery Atelier
          </h2>
          <p className="text-stone-200 text-xs max-w-2xl leading-relaxed">
            Custom signature olfactory creation crafted by French master noses using authentic Indian botanicals: 30-year aged Mysore sandalwood, Assamese oud, and Kannauj damascena rose.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 text-center shrink-0">
          <div className="p-3 bg-white/10 rounded-2xl border border-white/20 space-y-0.5">
            <span className="text-[9px] uppercase tracking-wider text-stone-300 font-bold block">
              Maceration Chamber
            </span>
            <strong className="font-serif text-xl font-bold text-[#D4AF37] block">21 Days</strong>
            <span className="text-[9px] text-stone-200 font-medium">Dark Cold Aged</span>
          </div>

          <div className="p-3 bg-white/10 rounded-2xl border border-white/20 space-y-0.5">
            <span className="text-[9px] uppercase tracking-wider text-stone-300 font-bold block">
              Concentration
            </span>
            <strong className="font-serif text-xl font-bold text-white block">30% Extrait</strong>
            <span className="text-[9px] text-emerald-300 font-medium">24h+ Sillage</span>
          </div>
        </div>
      </div>

      {/* Sub-Tabs */}
      <div className="flex items-center gap-2 border-b border-[#E8DFC8] pb-3 overflow-x-auto text-xs">
        {[
          { id: 'bespoke', label: 'Bespoke Olfactory Pyramid Compounder', icon: Sparkles },
          { id: 'hairmist', label: 'Alcohol-Free Hair Perfume & Glaze', icon: Droplets },
          { id: 'archive', label: 'VIP Commissioned Formula Archive', icon: Crown },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold transition-all whitespace-nowrap cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#8C2D4A] text-white shadow-xs'
                  : 'bg-white text-stone-600 hover:bg-[#FAF7F2] border border-[#E8DFC8]'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {activeTab === 'bespoke' && <FragrancePyramidCompounder />}
      {activeTab === 'hairmist' && <HairMistFormulationConsole />}

      {activeTab === 'archive' && (
        <div className="p-6 rounded-2xl bg-white border border-[#E8DFC8] space-y-4 text-xs">
          <h3 className="font-serif font-bold text-lg text-stone-900 pb-3 border-b border-[#F3EDE2]">
            Commissioned Fragrance Archives & Maceration Vault
          </h3>

          <div className="space-y-3">
            {SAMPLE_FRAGRANCE_DOSSIERS.map((dossier) => (
              <div
                key={dossier.id}
                className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-[#8C2D4A]">{dossier.dossierNumber}</span>
                    <strong className="font-serif text-sm text-stone-900 font-bold">"{dossier.fragranceName}"</strong>
                    <Badge variant="gold" size="xs">
                      {dossier.concentrationType}
                    </Badge>
                  </div>
                  <p className="text-stone-600 text-[11px]">
                    Patron: <strong>{dossier.clientName}</strong> • Bottle: <strong>{dossier.bottleSizeMl}ml Flacon (Monogram: {dossier.engravedBottleMonogram})</strong>
                  </p>
                  <p className="text-stone-500 text-[10px]">
                    Pyramid: {dossier.topNotes.join(', ')} → {dossier.heartNotes.join(', ')} → {dossier.baseNotes.join(', ')}
                  </p>
                </div>

                <div className="text-right shrink-0">
                  <span className="font-mono font-bold text-sm text-[#8C2D4A] block">
                    {formatINR(dossier.totalPriceINR)}
                  </span>
                  <Badge variant="success" size="xs">
                    Maceration Matures: {dossier.macerationDateDue}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
