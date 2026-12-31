import React, { useState } from 'react';
import {
  PERFUMERY_INGREDIENTS,
  PerfumeNoteIngredient,
  BespokeFragranceDossier
} from '../../data/perfumeryData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { formatINR } from '../../utils/formatters';
import {
  Sparkles,
  Droplets,
  Layers,
  Heart,
  Crown,
  Clock,
  CheckCircle2,
  FileCheck,
  Flame
} from 'lucide-react';

export interface FragrancePyramidCompounderProps {
  clientName?: string;
  onSaveDossier?: (dossier: BespokeFragranceDossier) => void;
}

export const FragrancePyramidCompounder: React.FC<FragrancePyramidCompounderProps> = ({
  clientName = 'Ananya Reddy',
  onSaveDossier,
}) => {
  const [fragranceName, setFragranceName] = useState('Oud Damascena Extrait');
  const [monogram, setMonogram] = useState('A.R.');
  const [selectedTopNotes, setSelectedTopNotes] = useState<string[]>([PERFUMERY_INGREDIENTS[0].id]);
  const [selectedHeartNotes, setSelectedHeartNotes] = useState<string[]>([PERFUMERY_INGREDIENTS[3].id]);
  const [selectedBaseNotes, setSelectedBaseNotes] = useState<string[]>([
    PERFUMERY_INGREDIENTS[6].id,
    PERFUMERY_INGREDIENTS[7].id,
  ]);
  const [concentration, setConcentration] = useState<'Eau de Parfum (20% Oil)' | 'Extrait de Parfum (30% Oil)'>('Extrait de Parfum (30% Oil)');
  const [bottleSize, setBottleSize] = useState<50 | 100>(100);

  const topIngredients = PERFUMERY_INGREDIENTS.filter((i) => i.tier === 'Top');
  const heartIngredients = PERFUMERY_INGREDIENTS.filter((i) => i.tier === 'Heart');
  const baseIngredients = PERFUMERY_INGREDIENTS.filter((i) => i.tier === 'Base');

  const calculateTotalCost = () => {
    let cost = bottleSize === 100 ? 12000 : 7500;
    if (concentration.includes('Extrait')) cost += 3500;
    if (selectedBaseNotes.some((id) => id === 'base-oud')) cost += 3000;
    return cost;
  };

  const handleSave = () => {
    const record: BespokeFragranceDossier = {
      id: `parf-${Date.now()}`,
      dossierNumber: `PARFUM-2026-00${Math.floor(10 + Math.random() * 90)}`,
      clientName,
      fragranceName,
      olfactoryFamily: 'Oriental Woody',
      topNotes: topIngredients.filter((i) => selectedTopNotes.includes(i.id)).map((i) => i.name),
      heartNotes: heartIngredients.filter((i) => selectedHeartNotes.includes(i.id)).map((i) => i.name),
      baseNotes: baseIngredients.filter((i) => selectedBaseNotes.includes(i.id)).map((i) => i.name),
      concentrationType: concentration,
      bottleSizeMl: bottleSize,
      engravedBottleMonogram: monogram,
      macerationDateDue: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      totalPriceINR: calculateTotalCost(),
      status: 'macerating',
    };

    onSaveDossier?.(record);
    alert(`Bespoke Fragrance Formula "${fragranceName}" archived! Maceration chamber scheduled for 21-day aging.`);
  };

  return (
    <div className="space-y-6 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs text-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#F3EDE2]">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-serif font-bold text-xl text-stone-900 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#8C2D4A]" />
              Bespoke Olfactory Fragrance Pyramid Compounder
            </h3>
            <Badge variant="gold" size="xs">
              Haute Parfumerie
            </Badge>
          </div>
          <p className="text-stone-500 mt-1">
            Formulate custom French-Indian haute perfumery with aged Mysore sandalwood, Assamese agarwood, and Kannauj damascena rose for patron <strong>{clientName}</strong>.
          </p>
        </div>

        <div className="font-serif font-bold text-xl text-[#8C2D4A]">
          {formatINR(calculateTotalCost())}
        </div>
      </div>

      {/* Flacon Customization & Specs */}
      <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-4">
        <h4 className="font-serif font-bold text-sm text-stone-900">
          Flacon & Concentration Configuration
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <div>
            <label className="block text-[11px] font-bold text-stone-700 mb-1">
              Bespoke Fragrance Name *
            </label>
            <input
              type="text"
              value={fragranceName}
              onChange={(e) => setFragranceName(e.target.value)}
              className="w-full px-3 py-1.5 rounded-lg border border-[#E8DFC8] bg-white text-xs font-serif font-bold text-stone-900"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-stone-700 mb-1">
              Flacon Laser Monogram
            </label>
            <input
              type="text"
              maxLength={4}
              value={monogram}
              onChange={(e) => setMonogram(e.target.value.toUpperCase())}
              className="w-full px-3 py-1.5 rounded-lg border border-[#E8DFC8] bg-white text-xs font-serif font-bold text-[#8C2D4A] tracking-widest text-center"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-stone-700 mb-1">
              Concentration Grade
            </label>
            <select
              value={concentration}
              onChange={(e) => setConcentration(e.target.value as any)}
              className="w-full px-3 py-1.5 rounded-lg border border-[#E8DFC8] bg-white text-xs font-medium"
            >
              <option value="Eau de Parfum (20% Oil)">Eau de Parfum (20% Pure Essential)</option>
              <option value="Extrait de Parfum (30% Oil)">Extrait de Parfum (30% Pure Extract)</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-stone-700 mb-1">
              Hand-Blown Crystal Bottle
            </label>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setBottleSize(50)}
                className={`flex-1 py-1.5 rounded-lg border font-bold text-xs cursor-pointer ${
                  bottleSize === 50
                    ? 'bg-[#8C2D4A] text-white border-[#8C2D4A]'
                    : 'bg-white text-stone-700 border-[#E8DFC8]'
                }`}
              >
                50 ml
              </button>
              <button
                type="button"
                onClick={() => setBottleSize(100)}
                className={`flex-1 py-1.5 rounded-lg border font-bold text-xs cursor-pointer ${
                  bottleSize === 100
                    ? 'bg-[#8C2D4A] text-white border-[#8C2D4A]'
                    : 'bg-white text-stone-700 border-[#E8DFC8]'
                }`}
              >
                100 ml
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 3-Tier Olfactory Pyramid Selector */}
      <div className="space-y-4">
        {/* Top Notes */}
        <div className="p-4 rounded-xl bg-amber-50/40 border border-amber-200/60 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-serif font-bold text-xs text-amber-900 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-amber-600" />
              TOP NOTES (First Impression: 0 to 2 Hours)
            </span>
            <Badge variant="gold" size="xs">
              20% Formulation Ratio
            </Badge>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {topIngredients.map((item) => {
              const isSelected = selectedTopNotes.includes(item.id);
              return (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => {
                    if (isSelected) {
                      setSelectedTopNotes(selectedTopNotes.filter((id) => id !== item.id));
                    } else {
                      setSelectedTopNotes([...selectedTopNotes, item.id]);
                    }
                  }}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer space-y-1 ${
                    isSelected
                      ? 'bg-white border-[#8C2D4A] shadow-xs ring-1 ring-[#8C2D4A]'
                      : 'bg-white/60 border-amber-200 hover:bg-white'
                  }`}
                >
                  <strong className="block text-stone-900 text-xs">{item.name}</strong>
                  <span className="text-[10px] text-stone-500 block">{item.origin}</span>
                  <p className="text-[10px] text-stone-600 leading-relaxed">{item.scentProfile}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Heart Notes */}
        <div className="p-4 rounded-xl bg-rose-50/40 border border-rose-200/60 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-serif font-bold text-xs text-rose-900 flex items-center gap-1.5">
              <Heart className="w-3.5 h-3.5 text-rose-600" />
              HEART NOTES (Core Olfactory Body: 2 to 8 Hours)
            </span>
            <Badge variant="stone" size="xs">
              45% Formulation Ratio
            </Badge>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {heartIngredients.map((item) => {
              const isSelected = selectedHeartNotes.includes(item.id);
              return (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => {
                    if (isSelected) {
                      setSelectedHeartNotes(selectedHeartNotes.filter((id) => id !== item.id));
                    } else {
                      setSelectedHeartNotes([...selectedHeartNotes, item.id]);
                    }
                  }}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer space-y-1 ${
                    isSelected
                      ? 'bg-white border-[#8C2D4A] shadow-xs ring-1 ring-[#8C2D4A]'
                      : 'bg-white/60 border-rose-200 hover:bg-white'
                  }`}
                >
                  <strong className="block text-stone-900 text-xs">{item.name}</strong>
                  <span className="text-[10px] text-stone-500 block">{item.origin}</span>
                  <p className="text-[10px] text-stone-600 leading-relaxed">{item.scentProfile}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Base Notes */}
        <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-serif font-bold text-xs text-stone-900 flex items-center gap-1.5">
              <Crown className="w-3.5 h-3.5 text-[#D4AF37]" />
              BASE NOTES (Substantive Drydown: 8 to 24+ Hours)
            </span>
            <Badge variant="gold" size="xs">
              35% Formulation Ratio
            </Badge>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {baseIngredients.map((item) => {
              const isSelected = selectedBaseNotes.includes(item.id);
              return (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => {
                    if (isSelected) {
                      setSelectedBaseNotes(selectedBaseNotes.filter((id) => id !== item.id));
                    } else {
                      setSelectedBaseNotes([...selectedBaseNotes, item.id]);
                    }
                  }}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer space-y-1 ${
                    isSelected
                      ? 'bg-white border-[#8C2D4A] shadow-xs ring-1 ring-[#8C2D4A]'
                      : 'bg-white/60 border-[#E8DFC8] hover:bg-white'
                  }`}
                >
                  <strong className="block text-stone-900 text-xs">{item.name}</strong>
                  <span className="text-[10px] text-stone-500 block">{item.origin}</span>
                  <p className="text-[10px] text-stone-600 leading-relaxed">{item.scentProfile}</p>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="flex items-center justify-between pt-3 border-t border-stone-200">
        <span className="text-stone-500 text-[11px]">
          Includes luxury silk-lined presentation box, certificate of authenticity & 21-day maceration log.
        </span>

        <Button
          variant="gold"
          size="sm"
          leftIcon={<FileCheck className="w-4 h-4" />}
          onClick={handleSave}
        >
          Archive & Commission Formula
        </Button>
      </div>
    </div>
  );
};
