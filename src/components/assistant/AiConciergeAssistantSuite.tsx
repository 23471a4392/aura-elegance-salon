import React, { useState } from 'react';
import { BespokeRitualRecommenderView } from './BespokeRitualRecommenderView';
import { StyleAdvisorChatDrawer } from './StyleAdvisorChatDrawer';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  Sparkles,
  Bot,
  MessageSquare,
  Calendar,
  Layers,
  Heart
} from 'lucide-react';

export const AiConciergeAssistantSuite: React.FC = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-stone-900 via-[#361E2C] to-[#7A233D] text-white shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-white/10 border border-white/20">
              <Bot className="w-5 h-5 text-[#D4AF37]" />
            </div>
            <span className="text-[11px] uppercase tracking-widest text-[#D4AF37] font-bold">
              Autonomous Intelligence & Styling Engine
            </span>
          </div>
          <h2 className="font-serif text-2xl md:text-3xl font-bold">
            Aura AI Style & Ritual Concierge
          </h2>
          <p className="text-stone-200 text-xs max-w-2xl leading-relaxed">
            Personalized algorithmic beauty itineraries, multi-week bridal transformations, CDSCO contraindication checks, and live consultation directly with our trained AI Concierge.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <Button
            variant="gold"
            size="md"
            leftIcon={<MessageSquare className="w-4 h-4" />}
            onClick={() => setIsChatOpen(true)}
          >
            Open Live AI Concierge Chat
          </Button>
        </div>
      </div>

      {/* Main Recommender */}
      <BespokeRitualRecommenderView />

      {/* Slide-Over Chat Drawer */}
      {isChatOpen && (
        <StyleAdvisorChatDrawer
          isOpen={isChatOpen}
          onClose={() => setIsChatOpen(false)}
        />
      )}
    </div>
  );
};
