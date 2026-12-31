import React, { useState } from 'react';
import { NpsSentimentDashboardView } from './NpsSentimentDashboardView';
import { DetractorResolutionModal } from './DetractorResolutionModal';
import { DetailedGuestFeedbackRecord } from '../../data/sentimentData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  Heart,
  Star,
  Sparkles,
  TrendingUp,
  Award
} from 'lucide-react';

export const GuestExperienceSentimentSuite: React.FC = () => {
  const [resolvingFeedback, setResolvingFeedback] = useState<DetailedGuestFeedbackRecord | null>(null);

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-stone-900 via-[#361E28] to-[#691F34] text-white shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-white/10 border border-white/20">
              <Heart className="w-5 h-5 text-[#D4AF37]" />
            </div>
            <span className="text-[11px] uppercase tracking-widest text-[#D4AF37] font-bold">
              Guest Sentiment & Net Promoter Score (NPS)
            </span>
          </div>
          <h2 className="font-serif text-2xl md:text-3xl font-bold">
            Guest Experience & CSAT Resolution Suite
          </h2>
          <p className="text-stone-200 text-xs max-w-2xl leading-relaxed">
            Continuous sentiment indexing across all 5 sanctuaries. Real-time NLP review sentiment analysis, rapid 2-hour detractor recovery SLA, and multi-dimensional artistry evaluations.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 text-center shrink-0">
          <div className="p-3 bg-white/10 rounded-2xl border border-white/20 space-y-0.5">
            <span className="text-[9px] uppercase tracking-wider text-stone-300 font-bold block">
              Global NPS
            </span>
            <strong className="font-serif text-xl font-bold text-[#D4AF37] block">+82</strong>
            <span className="text-[9px] text-emerald-300 font-medium">World Class Index</span>
          </div>

          <div className="p-3 bg-white/10 rounded-2xl border border-white/20 space-y-0.5">
            <span className="text-[9px] uppercase tracking-wider text-stone-300 font-bold block">
              Resolution Rate
            </span>
            <strong className="font-serif text-xl font-bold text-white block">100%</strong>
            <span className="text-[9px] text-stone-200 font-medium">2hr SLA Met</span>
          </div>
        </div>
      </div>

      <NpsSentimentDashboardView
        onResolveDetractor={(rec) => setResolvingFeedback(rec)}
      />

      {resolvingFeedback && (
        <DetractorResolutionModal
          isOpen={!!resolvingFeedback}
          onClose={() => setResolvingFeedback(null)}
          feedback={resolvingFeedback}
          onResolved={(updated) => {
            setResolvingFeedback(null);
          }}
        />
      )}
    </div>
  );
};
