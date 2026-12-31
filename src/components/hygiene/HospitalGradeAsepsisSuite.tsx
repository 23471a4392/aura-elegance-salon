import React, { useState } from 'react';
import { LinenInventoryTracker } from './LinenInventoryTracker';
import { BiologicalSporeIncubationLog } from './BiologicalSporeIncubationLog';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  ShieldCheck,
  Microscope,
  Shirt,
  Sparkles,
  Flame,
  CheckCircle2
} from 'lucide-react';

export const HospitalGradeAsepsisSuite: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'linen' | 'spores' | 'standards'>('linen');

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-stone-900 via-[#1C2D27] to-[#1E3A31] text-white shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-white/10 border border-white/20">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
            </div>
            <span className="text-[11px] uppercase tracking-widest text-emerald-300 font-bold">
              Hospital-Grade Asepsis & Traceability
            </span>
          </div>
          <h2 className="font-serif text-2xl md:text-3xl font-bold">
            Hygiene, Autoclave & Linen Sterilization Hub
          </h2>
          <p className="text-stone-200 text-xs max-w-2xl leading-relaxed">
            NABH hospital standards implemented across all 5 Bengaluru sanctuaries. Class B vacuum autoclaves, 56°C biological spore incubators, RFID Egyptian cotton linen tracking, and zero cross-contamination protocols.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 text-center shrink-0">
          <div className="p-3 bg-white/10 rounded-2xl border border-white/20 space-y-0.5">
            <span className="text-[9px] uppercase tracking-wider text-stone-300 font-bold block">
              Spore Validation
            </span>
            <strong className="font-serif text-xl font-bold text-emerald-400 block">100% Negative</strong>
            <span className="text-[9px] text-stone-200 font-medium">Zero Pathogen Growth</span>
          </div>

          <div className="p-3 bg-white/10 rounded-2xl border border-white/20 space-y-0.5">
            <span className="text-[9px] uppercase tracking-wider text-stone-300 font-bold block">
              Thermal Wash Temp
            </span>
            <strong className="font-serif text-xl font-bold text-[#D4AF37] block">90.0°C</strong>
            <span className="text-[9px] text-stone-200 font-medium">Ozone Cycle Active</span>
          </div>
        </div>
      </div>

      {/* Sub-Tabs */}
      <div className="flex items-center gap-2 border-b border-[#E8DFC8] pb-3 overflow-x-auto text-xs">
        {[
          { id: 'linen', label: 'Luxury Linen & Industrial Laundry Hub', icon: Shirt },
          { id: 'spores', label: 'Biological Spore Indicator (BSI) Registry', icon: Microscope },
          { id: 'standards', label: 'Hospital Sterilization Protocol Standards', icon: ShieldCheck },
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

      {activeTab === 'linen' && <LinenInventoryTracker />}
      {activeTab === 'spores' && <BiologicalSporeIncubationLog />}

      {activeTab === 'standards' && (
        <div className="p-6 rounded-2xl bg-white border border-[#E8DFC8] space-y-4 text-xs">
          <h3 className="font-serif font-bold text-lg text-stone-900 pb-3 border-b border-[#F3EDE2]">
            Four-Stage Sterilization & Decontamination Lifecycle
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-2">
              <span className="font-mono font-bold text-xs text-[#8C2D4A] block">STAGE 1</span>
              <strong className="font-bold text-stone-900 block text-sm">Ultrasonic Enzymatic Bath</strong>
              <p className="text-stone-600 text-[11px] leading-relaxed">
                Submersion in multi-enzyme biological bath at 40°C with 42 kHz ultrasonic cavitation to dissolve organic debris and protein deposits.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-2">
              <span className="font-mono font-bold text-xs text-[#8C2D4A] block">STAGE 2</span>
              <strong className="font-bold text-stone-900 block text-sm">Thermal Disinfection & Rinse</strong>
              <p className="text-stone-600 text-[11px] leading-relaxed">
                Demineralized water rinse with medical-grade air-jet drying to prevent waterborne mineral stains on precision tungsten burrs.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-2">
              <span className="font-mono font-bold text-xs text-[#8C2D4A] block">STAGE 3</span>
              <strong className="font-bold text-stone-900 block text-sm">Hermetic Pouch Sealing</strong>
              <p className="text-stone-600 text-[11px] leading-relaxed">
                Sealing in medical self-seal sterilization pouches with integrated internal and external chemical indicators.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-2">
              <span className="font-mono font-bold text-xs text-[#8C2D4A] block">STAGE 4</span>
              <strong className="font-bold text-stone-900 block text-sm">Class B Vacuum Autoclave</strong>
              <p className="text-stone-600 text-[11px] leading-relaxed">
                Fractionated triple-vacuum pulse at 134°C (2.1 bar) for 18 minutes. Destroys all bacterial spores, viruses, and prions.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
