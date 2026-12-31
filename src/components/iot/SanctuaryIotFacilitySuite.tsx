import React, { useState } from 'react';
import { IotTelemetryMatrixView } from './IotTelemetryMatrixView';
import { WaterPurityDesalinationConsole } from './WaterPurityDesalinationConsole';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  Activity,
  Droplets,
  Wind,
  ShieldCheck,
  Server
} from 'lucide-react';

export const SanctuaryIotFacilitySuite: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'sensors' | 'water'>('sensors');

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-stone-900 via-[#192738] to-[#253D59] text-white shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-white/10 border border-white/20">
              <Activity className="w-5 h-5 text-[#D4AF37]" />
            </div>
            <span className="text-[11px] uppercase tracking-widest text-[#D4AF37] font-bold">
              Smart Sanctuary Facility Telemetry
            </span>
          </div>
          <h2 className="font-serif text-2xl md:text-3xl font-bold">
            Real-Time IoT Sensors & Soft Water Facility Hub
          </h2>
          <p className="text-stone-200 text-xs max-w-2xl leading-relaxed">
            Automated environmental health governance. 3.2°dH soft water for Takara shampoo basins, 68 PPM reverse osmosis beverage purity, and HEPA H14 particulate filtration.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 text-center shrink-0">
          <div className="p-3 bg-white/10 rounded-2xl border border-white/20 space-y-0.5">
            <span className="text-[9px] uppercase tracking-wider text-stone-300 font-bold block">
              Water Hardness
            </span>
            <strong className="font-serif text-xl font-bold text-blue-300 block">3.2 °dH</strong>
            <span className="text-[9px] text-stone-200 font-medium">Limescale Free</span>
          </div>

          <div className="p-3 bg-white/10 rounded-2xl border border-white/20 space-y-0.5">
            <span className="text-[9px] uppercase tracking-wider text-stone-300 font-bold block">
              Air Quality
            </span>
            <strong className="font-serif text-xl font-bold text-emerald-300 block">4.8 µg</strong>
            <span className="text-[9px] text-stone-200 font-medium">HEPA H14 Pure</span>
          </div>
        </div>
      </div>

      {/* Sub-Tabs */}
      <div className="flex items-center gap-2 border-b border-[#E8DFC8] pb-3 overflow-x-auto text-xs">
        {[
          { id: 'sensors', label: 'MQTT Facility Telemetry & Sensor Matrix', icon: Activity },
          { id: 'water', label: 'Reverse Osmosis Desalination & Softener Console', icon: Droplets },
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

      {activeTab === 'sensors' && <IotTelemetryMatrixView />}
      {activeTab === 'water' && <WaterPurityDesalinationConsole />}
    </div>
  );
};
