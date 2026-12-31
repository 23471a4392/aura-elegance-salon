import React, { useState } from 'react';
import { FreshMasqueCompounder } from './FreshMasqueCompounder';
import { ScalpPeelingProtocolView } from './ScalpPeelingProtocolView';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  FlaskConical,
  Leaf,
  Droplets,
  Sparkles
} from 'lucide-react';

export const ArtisanalApothecaryLabSuite: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'masque' | 'peeling'>('masque');

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-stone-900 via-[#1C2C24] to-[#2B4739] text-white shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-white/10 border border-white/20">
              <FlaskConical className="w-5 h-5 text-[#D4AF37]" />
            </div>
            <span className="text-[11px] uppercase tracking-widest text-[#D4AF37] font-bold">
              Bio-Active Fresh Botanical Apothecary
            </span>
          </div>
          <h2 className="font-serif text-2xl md:text-3xl font-bold">
            Chairside Organic Hair Masque & Scalp Peeling Lab
          </h2>
          <p className="text-stone-200 text-xs max-w-2xl leading-relaxed">
            Fresh chairside compounding with zero chemical preservatives. Hass avocado butter, raw forest honey, cold-pressed virgin moringa oil, and 4.8 pH acid mantle sealing.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 text-center shrink-0">
          <div className="p-3 bg-white/10 rounded-2xl border border-white/20 space-y-0.5">
            <span className="text-[9px] uppercase tracking-wider text-stone-300 font-bold block">
              Purity Grade
            </span>
            <strong className="font-serif text-xl font-bold text-emerald-300 block">100% Raw</strong>
            <span className="text-[9px] text-stone-200 font-medium">Zero Parabens</span>
          </div>

          <div className="p-3 bg-white/10 rounded-2xl border border-white/20 space-y-0.5">
            <span className="text-[9px] uppercase tracking-wider text-stone-300 font-bold block">
              Target pH
            </span>
            <strong className="font-serif text-xl font-bold text-[#D4AF37] block">4.8 pH</strong>
            <span className="text-[9px] text-stone-200 font-medium">Cuticle Sealing</span>
          </div>
        </div>
      </div>

      {/* Sub-Tabs */}
      <div className="flex items-center gap-2 border-b border-[#E8DFC8] pb-3 overflow-x-auto text-xs">
        {[
          { id: 'masque', label: 'Chairside Fresh Masque Compounding & Potting', icon: FlaskConical },
          { id: 'peeling', label: 'Enzymatic Scalp Peeling & Ozone Protocol', icon: Droplets },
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

      {activeTab === 'masque' && <FreshMasqueCompounder />}
      {activeTab === 'peeling' && <ScalpPeelingProtocolView />}
    </div>
  );
};
