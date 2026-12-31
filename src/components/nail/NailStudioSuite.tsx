import React, { useState } from 'react';
import { PodologyDiagnosticView } from './PodologyDiagnosticView';
import { RussianManicureArchitectureConsole } from './RussianManicureArchitectureConsole';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  Sparkles,
  Footprints,
  Scissors,
  Layers,
  Crown
} from 'lucide-react';

export const NailStudioSuite: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'russian' | 'podology' | 'art'>('russian');

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-stone-900 via-[#3B2028] to-[#8C2D4A] text-white shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-white/10 border border-white/20">
              <Sparkles className="w-5 h-5 text-[#D4AF37]" />
            </div>
            <span className="text-[11px] uppercase tracking-widest text-[#D4AF37] font-bold">
              Haute Nail Architecture & Podiatry
            </span>
          </div>
          <h2 className="font-serif text-2xl md:text-3xl font-bold">
            Russian Dry Manicure & Medical Podology Studio
          </h2>
          <p className="text-stone-200 text-xs max-w-2xl leading-relaxed">
            4-week zero-cuticle Russian dry technique, diamond bit e-file sculpting, BIAB apex reinforcement, and hospital-grade corrective podology for ingrown nails and heel fissures.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 text-center shrink-0">
          <div className="p-3 bg-white/10 rounded-2xl border border-white/20 space-y-0.5">
            <span className="text-[9px] uppercase tracking-wider text-stone-300 font-bold block">
              Sterilization
            </span>
            <strong className="font-serif text-xl font-bold text-emerald-400 block">Class B</strong>
            <span className="text-[9px] text-stone-200 font-medium">Vacuum Autoclaved</span>
          </div>

          <div className="p-3 bg-white/10 rounded-2xl border border-white/20 space-y-0.5">
            <span className="text-[9px] uppercase tracking-wider text-stone-300 font-bold block">
              Longevity
            </span>
            <strong className="font-serif text-xl font-bold text-[#D4AF37] block">28 Days</strong>
            <span className="text-[9px] text-stone-200 font-medium">Zero-Chipping Wear</span>
          </div>
        </div>
      </div>

      {/* Sub-Tabs */}
      <div className="flex items-center gap-2 border-b border-[#E8DFC8] pb-3 overflow-x-auto text-xs">
        {[
          { id: 'russian', label: 'Russian Dry Manicure & BIAB Apex', icon: Sparkles },
          { id: 'podology', label: 'Medical Podology & Corrective Foot Clinic', icon: Footprints },
          { id: 'art', label: 'Swarovski Crystal & Chrome Glaze Tariff', icon: Crown },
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

      {activeTab === 'russian' && <RussianManicureArchitectureConsole />}
      {activeTab === 'podology' && <PodologyDiagnosticView />}

      {activeTab === 'art' && (
        <div className="p-6 rounded-2xl bg-white border border-[#E8DFC8] space-y-4 text-xs">
          <h3 className="font-serif font-bold text-lg text-stone-900 pb-3 border-b border-[#F3EDE2]">
            Artisanal Nail Embellishments & Swarovski Crystal Tariff
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-2">
              <strong className="font-bold text-stone-900 block text-sm">Hailey Bieber Glazed Donut Chrome</strong>
              <p className="text-stone-600 text-[11px]">
                Ultra-fine pearl chrome pigment rubbed over milky white BIAB base for an iridescent pearl mirror glow.
              </p>
              <div className="font-mono font-bold text-[#8C2D4A] text-xs">₹1,200 (Full Set 10 Nails)</div>
            </div>

            <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-2">
              <strong className="font-bold text-stone-900 block text-sm">Genuine Swarovski Aurora Borealis Crystals</strong>
              <p className="text-stone-600 text-[11px]">
                Hand-set certified Austrian crystals sealed with micro-crystal gel resin for unbreakable hold.
              </p>
              <div className="font-mono font-bold text-[#8C2D4A] text-xs">₹250 per Accent Nail (or ₹1,800 Full Crown)</div>
            </div>

            <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-2">
              <strong className="font-bold text-stone-900 block text-sm">Micro-Fine French Smile Line Couture</strong>
              <p className="text-stone-600 text-[11px]">
                Crisp 0.8mm hand-painted smile lines with metallic gold leaf or crisp optical white pigment.
              </p>
              <div className="font-mono font-bold text-[#8C2D4A] text-xs">₹800 (Full Set 10 Nails)</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
