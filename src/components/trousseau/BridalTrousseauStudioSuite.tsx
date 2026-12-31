import React, { useState } from 'react';
import { CoutureMonogramStudioView } from './CoutureMonogramStudioView';
import { GarmentSteamingQueueModal } from './GarmentSteamingQueueModal';
import { SAMPLE_STEAMING_QUEUE, GarmentSteamingQueueItem } from '../../data/trousseauData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  Sparkles,
  Shirt,
  Wind,
  CheckCircle2,
  Clock,
  Plus
} from 'lucide-react';

export const BridalTrousseauStudioSuite: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'monogram' | 'steaming'>('monogram');
  const [isSteamingModalOpen, setIsSteamingModalOpen] = useState(false);
  const [steamingQueue, setSteamingQueue] = useState<GarmentSteamingQueueItem[]>(SAMPLE_STEAMING_QUEUE);

  const handleUpdateStatus = (id: string, newStatus: GarmentSteamingQueueItem['status']) => {
    setSteamingQueue(
      steamingQueue.map((s) => (s.id === id ? { ...s, status: newStatus } : s))
    );
  };

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-stone-900 via-[#361E28] to-[#5C2134] text-white shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-white/10 border border-white/20">
              <Sparkles className="w-5 h-5 text-[#D4AF37]" />
            </div>
            <span className="text-[11px] uppercase tracking-widest text-[#D4AF37] font-bold">
              Haute Bridal Trousseau & Couture Valet
            </span>
          </div>
          <h2 className="font-serif text-2xl md:text-3xl font-bold">
            Bridal Monogram & Designer Steaming Atelier
          </h2>
          <p className="text-stone-200 text-xs max-w-2xl leading-relaxed">
            24K gold bullion wire personalized monogramming for mulberry silk kimonos, and Laurastar Switzerland 150°C pulse steaming for Sabyasachi & Manish Malhotra couture.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <Button
            variant="gold"
            size="md"
            leftIcon={<Wind className="w-4 h-4" />}
            onClick={() => setIsSteamingModalOpen(true)}
          >
            Queue Designer Steaming
          </Button>
        </div>
      </div>

      {/* Sub-Tabs */}
      <div className="flex items-center gap-2 border-b border-[#E8DFC8] pb-3 overflow-x-auto text-xs">
        {[
          { id: 'monogram', label: 'Couture Silk Robe Monogram Studio', icon: Sparkles },
          { id: 'steaming', label: 'Live Designer Garment Steaming Queue', icon: Wind },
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

      {activeTab === 'monogram' && (
        <CoutureMonogramStudioView
          onOpenNewSteamingTicket={() => setIsSteamingModalOpen(true)}
        />
      )}

      {activeTab === 'steaming' && (
        <div className="space-y-6 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs text-xs">
          <div className="flex items-center justify-between pb-3 border-b border-[#F3EDE2]">
            <h3 className="font-serif font-bold text-lg text-stone-900">
              Active Laurastar Steaming Pipeline
            </h3>
            <span className="font-mono text-stone-400 text-[10px]">
              Laurastar Smart U Pulse Mist @ 150°C
            </span>
          </div>

          <div className="space-y-3">
            {steamingQueue.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-xs text-[#8C2D4A]">
                      {item.ticketNumber}
                    </span>
                    <strong className="text-stone-900 text-xs font-serif font-bold">
                      {item.clientBrideOrGroomName}
                    </strong>
                    <Badge variant="purple" size="xs">
                      {item.designerLabel}
                    </Badge>
                  </div>
                  <p className="text-[11px] text-stone-600">
                    Garment: <strong>{item.garmentType}</strong> • Dest: <strong>{item.targetStationOrSuite}</strong>
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <Badge
                    variant={
                      item.status === 'placed_in_suite'
                        ? 'success'
                        : item.status === 'steaming_in_progress'
                        ? 'warning'
                        : 'stone'
                    }
                    size="xs"
                    withDot
                  >
                    {item.status === 'placed_in_suite'
                      ? 'Delivered to Suite'
                      : item.status === 'steaming_in_progress'
                      ? 'Steaming Active'
                      : 'In Queue'}
                  </Badge>

                  {item.status === 'in_queue' && (
                    <Button
                      variant="primary"
                      size="xs"
                      onClick={() => handleUpdateStatus(item.id, 'steaming_in_progress')}
                    >
                      Start Steaming
                    </Button>
                  )}

                  {item.status === 'steaming_in_progress' && (
                    <Button
                      variant="gold"
                      size="xs"
                      onClick={() => handleUpdateStatus(item.id, 'placed_in_suite')}
                    >
                      Deliver to Suite
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {isSteamingModalOpen && (
        <GarmentSteamingQueueModal
          isOpen={isSteamingModalOpen}
          onClose={() => setIsSteamingModalOpen(false)}
          onQueueItemAdded={(item) => setSteamingQueue([item, ...steamingQueue])}
        />
      )}
    </div>
  );
};
