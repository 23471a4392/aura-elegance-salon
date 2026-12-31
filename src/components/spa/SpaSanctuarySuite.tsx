import React, { useState } from 'react';
import { ShirodharaCalibrationView } from './ShirodharaCalibrationView';
import { ThermalStoneChakraMapper } from './ThermalStoneChakraMapper';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  Flower2,
  Droplets,
  Compass,
  Sparkles,
  Flame,
  HeartHandshake
} from 'lucide-react';

export const SpaSanctuarySuite: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'shirodhara' | 'chakra' | 'hammam'>('shirodhara');

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-stone-900 via-[#341B26] to-[#6E1F36] text-white shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-white/10 border border-white/20">
              <Flower2 className="w-5 h-5 text-[#D4AF37]" />
            </div>
            <span className="text-[11px] uppercase tracking-widest text-[#D4AF37] font-bold">
              Ayur-Veda & Thermal Hydrotherapy
            </span>
          </div>
          <h2 className="font-serif text-2xl md:text-3xl font-bold">
            Panchakarma & Somatic Wellness Sanctuary
          </h2>
          <p className="text-stone-200 text-xs max-w-2xl leading-relaxed">
            Authentic Kerala herbal tailam infusions, automated Shirodhara copper pot telemetry, volcanic basalt stone chakra thermal maps, and Turkish hammam scrub rituals.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 text-center shrink-0">
          <div className="p-3 bg-white/10 rounded-2xl border border-white/20 space-y-0.5">
            <span className="text-[9px] uppercase tracking-wider text-stone-300 font-bold block">
              Infusion Chamber
            </span>
            <strong className="font-serif text-xl font-bold text-white block">Suite 4</strong>
            <span className="text-[9px] text-emerald-300 font-medium">Copper Urli Calibrated</span>
          </div>

          <div className="p-3 bg-white/10 rounded-2xl border border-white/20 space-y-0.5">
            <span className="text-[9px] uppercase tracking-wider text-stone-300 font-bold block">
              Tailam Temp
            </span>
            <strong className="font-serif text-xl font-bold text-[#D4AF37] block">38.5°C</strong>
            <span className="text-[9px] text-stone-200 font-medium">Optimal Comfort</span>
          </div>
        </div>
      </div>

      {/* Sub-Tabs */}
      <div className="flex items-center gap-2 border-b border-[#E8DFC8] pb-3 overflow-x-auto text-xs">
        {[
          { id: 'shirodhara', label: 'Shirodhara Scalp Stream Telemetry', icon: Droplets },
          { id: 'chakra', label: '7-Chakra Volcanic Stone Mapping', icon: Compass },
          { id: 'hammam', label: 'Turkish Hammam & Mysore Ubtan Rituals', icon: Sparkles },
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

      {activeTab === 'shirodhara' && <ShirodharaCalibrationView />}
      {activeTab === 'chakra' && <ThermalStoneChakraMapper />}

      {activeTab === 'hammam' && (
        <div className="p-6 rounded-2xl bg-white border border-[#E8DFC8] space-y-4 text-xs">
          <div className="flex items-center justify-between pb-3 border-b border-[#F3EDE2]">
            <div>
              <h3 className="font-serif font-bold text-lg text-stone-900 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#8C2D4A]" />
                Royal Mysore Sandalwood Ubtan & Turkish Hammam
              </h3>
              <p className="text-stone-500 mt-0.5">
                Full-body exfoliation on heated marble belly stone with raw cane sugar, saffron, and organic rose water.
              </p>
            </div>
            <Badge variant="gold" size="sm">
              75 mins • ₹7,500
            </Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-2">
              <span className="font-bold text-stone-900 block text-sm">Step 1: Heated Marble Warming</span>
              <p className="text-stone-600 text-[11px] leading-relaxed">
                Client reclines on the central Gobektasi marble platform pre-warmed to 42°C to open pores and soften cutaneous keratin.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-2">
              <span className="font-bold text-stone-900 block text-sm">Step 2: Kessa Glove Exfoliation</span>
              <p className="text-stone-600 text-[11px] leading-relaxed">
                Vigorous circular friction using authentic silk Kessa mittens to roll away dead stratum corneum cells.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-2">
              <span className="font-bold text-stone-900 block text-sm">Step 3: Ubtan & Rose Water Cocoon</span>
              <p className="text-stone-600 text-[11px] leading-relaxed">
                Full body slathering of pure sandalwood paste, turmeric, chickpea flour and chilled organic Kannauj rose water.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
