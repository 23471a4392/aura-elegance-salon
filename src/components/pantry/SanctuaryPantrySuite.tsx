import React, { useState } from 'react';
import { BaristaDispatchQueueView } from './BaristaDispatchQueueView';
import { ArtisanalBeverageMenuOrderModal } from './ArtisanalBeverageMenuOrderModal';
import { SANCTUARY_BEVERAGE_MENU } from '../../data/pantryMenuData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { formatINR } from '../../utils/formatters';
import {
  Coffee,
  Sparkles,
  CupSoda,
  Clock,
  Heart,
  Plus
} from 'lucide-react';

export const SanctuaryPantrySuite: React.FC = () => {
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'queue' | 'menu'>('queue');

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-stone-900 via-[#36261E] to-[#693E2B] text-white shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-white/10 border border-white/20">
              <Coffee className="w-5 h-5 text-[#D4AF37]" />
            </div>
            <span className="text-[11px] uppercase tracking-widest text-[#D4AF37] font-bold">
              Artisanal Barista & Gourmet Pantry
            </span>
          </div>
          <h2 className="font-serif text-2xl md:text-3xl font-bold">
            Sanctuary Refreshments & Barista Bar
          </h2>
          <p className="text-stone-200 text-xs max-w-2xl leading-relaxed">
            Single-origin Blue Tokai pour-overs, Kashmiri Mongra saffron kahwa, marine collagen radiance elixirs, and vintage champagne flutes dispatched directly to guest styling stations.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 text-center shrink-0">
          <div className="p-3 bg-white/10 rounded-2xl border border-white/20 space-y-0.5">
            <span className="text-[9px] uppercase tracking-wider text-stone-300 font-bold block">
              Coffee Beans
            </span>
            <strong className="font-serif text-xl font-bold text-[#D4AF37] block">Attikan</strong>
            <span className="text-[9px] text-stone-200 font-medium">Single Origin V60</span>
          </div>

          <div className="p-3 bg-white/10 rounded-2xl border border-white/20 space-y-0.5">
            <span className="text-[9px] uppercase tracking-wider text-stone-300 font-bold block">
              Water Purity
            </span>
            <strong className="font-serif text-xl font-bold text-emerald-300 block">72 TDS</strong>
            <span className="text-[9px] text-stone-200 font-medium">Reverse Osmosis</span>
          </div>
        </div>
      </div>

      {/* Sub-Tabs */}
      <div className="flex items-center justify-between border-b border-[#E8DFC8] pb-3 text-xs">
        <div className="flex items-center gap-2">
          {[
            { id: 'queue', label: 'Live Barista Order Queue & Station Dispatches', icon: Coffee },
            { id: 'menu', label: 'Full Gourmet Sanctuary Refreshments Menu', icon: CupSoda },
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

        <Button
          variant="gold"
          size="sm"
          leftIcon={<Plus className="w-4 h-4" />}
          onClick={() => setIsOrderModalOpen(true)}
        >
          Order Beverage to Chair
        </Button>
      </div>

      {activeTab === 'queue' && <BaristaDispatchQueueView />}

      {activeTab === 'menu' && (
        <div className="p-6 rounded-2xl bg-white border border-[#E8DFC8] space-y-4 text-xs">
          <h3 className="font-serif font-bold text-lg text-stone-900 pb-3 border-b border-[#F3EDE2]">
            Artisanal Refreshments Catalog
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {SANCTUARY_BEVERAGE_MENU.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-2 flex flex-col justify-between"
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <Badge variant="gold" size="xs">
                      {item.isComplimentaryForVIP ? 'Complimentary VIP' : formatINR(item.standardPriceINR)}
                    </Badge>
                    <span className="font-mono text-[10px] text-stone-400">
                      {item.brewTimeMinutes} mins
                    </span>
                  </div>

                  <strong className="font-serif text-sm text-stone-900 block font-bold">
                    {item.name}
                  </strong>
                  <p className="text-[11px] text-stone-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-[#E8DFC8]/60 flex flex-wrap gap-1">
                  {item.dietaryTags.map((d, i) => (
                    <span key={i} className="text-[9px] px-1.5 py-0.5 rounded bg-white border border-[#E8DFC8] text-stone-700">
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {isOrderModalOpen && (
        <ArtisanalBeverageMenuOrderModal
          isOpen={isOrderModalOpen}
          onClose={() => setIsOrderModalOpen(false)}
        />
      )}
    </div>
  );
};
