import React, { useState } from 'react';
import { CircadianLightingController } from './CircadianLightingController';
import { BinauralSoundscapeConsole } from './BinauralSoundscapeConsole';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  Sun,
  Music,
  Wind,
  Sparkles,
  Sliders
} from 'lucide-react';

export const EnvironmentalAmbienceSuite: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'lighting' | 'sound'>('lighting');

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-stone-900 via-[#2E281F] to-[#544632] text-white shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-white/10 border border-white/20">
              <Sun className="w-5 h-5 text-[#D4AF37]" />
            </div>
            <span className="text-[11px] uppercase tracking-widest text-[#D4AF37] font-bold">
              Environmental Chronobiology & Bio-Acoustics
            </span>
          </div>
          <h2 className="font-serif text-2xl md:text-3xl font-bold">
            Sanctuary Ambience & Sensory Telemetry
          </h2>
          <p className="text-stone-200 text-xs max-w-2xl leading-relaxed">
            DALI-2 circadian lighting control with 98 CRI daylight presets for hair balayage coloring, 528Hz Solfeggio soundscapes, and HVAC essential oil micro-mist diffusion.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 text-center shrink-0">
          <div className="p-3 bg-white/10 rounded-2xl border border-white/20 space-y-0.5">
            <span className="text-[9px] uppercase tracking-wider text-stone-300 font-bold block">
              Color Fidelity
            </span>
            <strong className="font-serif text-xl font-bold text-[#D4AF37] block">98 CRI</strong>
            <span className="text-[9px] text-stone-200 font-medium">True-Tone LEDs</span>
          </div>

          <div className="p-3 bg-white/10 rounded-2xl border border-white/20 space-y-0.5">
            <span className="text-[9px] uppercase tracking-wider text-stone-300 font-bold block">
              Bio-Frequency
            </span>
            <strong className="font-serif text-xl font-bold text-emerald-300 block">528 Hz</strong>
            <span className="text-[9px] text-stone-200 font-medium">Vagal Relaxation</span>
          </div>
        </div>
      </div>

      {/* Sub-Tabs */}
      <div className="flex items-center gap-2 border-b border-[#E8DFC8] pb-3 overflow-x-auto text-xs">
        {[
          { id: 'lighting', label: 'Chronobiology & Circadian Lighting Matrix', icon: Sun },
          { id: 'sound', label: 'Solfeggio Soundscapes & HVAC Aromatherapy', icon: Music },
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

      {activeTab === 'lighting' && <CircadianLightingController />}
      {activeTab === 'sound' && <BinauralSoundscapeConsole />}
    </div>
  );
};
