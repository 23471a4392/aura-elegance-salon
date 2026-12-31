import React, { useState } from 'react';
import { HairColorFormulationCalculator } from './HairColorFormulationCalculator';
import { FusioDoseCustomMixer } from './FusioDoseCustomMixer';
import { ColorFormulationRecipe } from '../../data/trichologyData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  FlaskConical,
  Palette,
  Droplets,
  Sparkles,
  History,
  Scissors,
  CheckCircle2,
  Calendar
} from 'lucide-react';

export const TrichologyLabSuite: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'color' | 'fusio' | 'history'>('color');
  const [savedRecipes, setSavedRecipes] = useState<ColorFormulationRecipe[]>([
    {
      id: 'rec-01',
      clientName: 'Ananya Reddy',
      serviceDate: '2026-08-15',
      naturalBaseLevel: 3,
      targetToneLevel: 7,
      targetReflect: '.34 Honey Amber / Gold Copper',
      grayPercentage: 15,
      scalpSensitivity: 'normal',
      developerVolume: '20 Vol (6%)',
      components: [
        {
          productBrand: "L'Oréal Professionnel Inoa",
          shadeCode: '7.34 Honey Gold',
          grams: 60,
        },
      ],
      developerGrams: 90,
      olaplexNo1Ml: 3.75,
      mixingRatio: '1 : 1.5',
      developmentTimeMinutes: 35,
      specialistName: 'Kavita Nair',
      notes: 'Applied freehand balayage foils. Toned with Dialight 9.02 for high gloss sheen.',
    },
  ]);

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-stone-900 via-[#4A1525] to-[#8C2D4A] text-white shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-white/10 border border-white/20">
              <FlaskConical className="w-5 h-5 text-[#D4AF37]" />
            </div>
            <span className="text-[11px] uppercase tracking-widest text-[#D4AF37] font-bold">
              Haute Trichology & Color Chemistry
            </span>
          </div>
          <h2 className="font-serif text-2xl md:text-3xl font-bold">
            Backbar Chemical Formulation Console
          </h2>
          <p className="text-stone-200 text-xs max-w-2xl leading-relaxed">
            Standardized chemical safety protocols for hair colorists, bleach balayage artists, and Kérastase Fusio-Dose custom homelab treatments across Bengaluru sanctuaries.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 text-center shrink-0">
          <div className="p-3 bg-white/10 rounded-2xl border border-white/20 space-y-0.5">
            <span className="text-[9px] uppercase tracking-wider text-stone-300 font-bold block">
              Formulas Saved
            </span>
            <strong className="font-serif text-xl font-bold text-white block">
              {savedRecipes.length}
            </strong>
            <span className="text-[9px] text-emerald-300 font-medium">Logged in Dossier</span>
          </div>

          <div className="p-3 bg-white/10 rounded-2xl border border-white/20 space-y-0.5">
            <span className="text-[9px] uppercase tracking-wider text-stone-300 font-bold block">
              Olaplex Verified
            </span>
            <strong className="font-serif text-xl font-bold text-[#D4AF37] block">
              100%
            </strong>
            <span className="text-[9px] text-stone-200 font-medium">Bond Integrity</span>
          </div>
        </div>
      </div>

      {/* Sub-Tabs */}
      <div className="flex items-center gap-2 border-b border-[#E8DFC8] pb-3 overflow-x-auto text-xs">
        {[
          { id: 'color', label: 'Hair Color Chemistry & Weighing Scale', icon: Palette },
          { id: 'fusio', label: 'Kérastase Fusio-Dose Homelab Mixer', icon: Droplets },
          { id: 'history', label: `Logged Chemical Dossiers (${savedRecipes.length})`, icon: History },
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

      {/* Tab 1: Color Calculator */}
      {activeTab === 'color' && (
        <HairColorFormulationCalculator
          onSaveRecipe={(recipe) => {
            setSavedRecipes([recipe, ...savedRecipes]);
          }}
        />
      )}

      {/* Tab 2: Fusio-Dose Mixer */}
      {activeTab === 'fusio' && <FusioDoseCustomMixer />}

      {/* Tab 3: History Dossier */}
      {activeTab === 'history' && (
        <div className="space-y-4 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs text-xs">
          <h3 className="font-serif font-bold text-lg text-stone-900 flex items-center gap-2 pb-3 border-b border-[#F3EDE2]">
            <History className="w-4 h-4 text-[#8C2D4A]" />
            Archived Chemical Mixing Dossiers
          </h3>

          <div className="overflow-x-auto rounded-xl border border-[#E8DFC8]">
            <table className="w-full text-left">
              <thead className="bg-[#FAF7F2] text-stone-700 font-serif border-b border-[#E8DFC8]">
                <tr>
                  <th className="p-3">Client & Date</th>
                  <th className="p-3">Base & Target</th>
                  <th className="p-3">Fashion Reflect</th>
                  <th className="p-3">Developer</th>
                  <th className="p-3">Olaplex</th>
                  <th className="p-3">Specialist</th>
                  <th className="p-3">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3EDE2]">
                {savedRecipes.map((r) => (
                  <tr key={r.id} className="hover:bg-stone-50/50">
                    <td className="p-3">
                      <strong className="text-stone-900 block">{r.clientName}</strong>
                      <span className="text-[10px] text-stone-400 font-mono block">
                        {r.serviceDate}
                      </span>
                    </td>

                    <td className="p-3 font-mono font-bold text-stone-800">
                      Lvl {r.naturalBaseLevel} → Lvl {r.targetToneLevel}
                    </td>

                    <td className="p-3 font-semibold text-[#8C2D4A]">
                      {r.targetReflect}
                    </td>

                    <td className="p-3 text-stone-700 font-mono">
                      {r.developerVolume} ({r.developerGrams}g)
                    </td>

                    <td className="p-3 text-emerald-700 font-mono font-bold">
                      {r.olaplexNo1Ml} ml
                    </td>

                    <td className="p-3 text-stone-700">
                      {r.specialistName}
                    </td>

                    <td className="p-3 text-stone-500 text-[11px] max-w-[200px] truncate">
                      {r.notes}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
