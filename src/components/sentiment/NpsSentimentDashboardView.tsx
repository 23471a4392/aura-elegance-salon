import React, { useState } from 'react';
import {
  SAMPLE_DETAILED_FEEDBACKS,
  DetailedGuestFeedbackRecord,
  SentimentPolarity
} from '../../data/sentimentData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  Star,
  Sparkles,
  Heart,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  Filter,
  MessageSquare,
  Building2,
  Calendar
} from 'lucide-react';

export interface NpsSentimentDashboardViewProps {
  onResolveDetractor?: (record: DetailedGuestFeedbackRecord) => void;
}

export const NpsSentimentDashboardView: React.FC<NpsSentimentDashboardViewProps> = ({
  onResolveDetractor,
}) => {
  const [feedbacks, setFeedbacks] = useState<DetailedGuestFeedbackRecord[]>(SAMPLE_DETAILED_FEEDBACKS);
  const [filterPolarity, setFilterPolarity] = useState<string>('all');

  const promotersCount = feedbacks.filter((f) => f.sentimentPolarity === 'promoter').length;
  const detractorsCount = feedbacks.filter((f) => f.sentimentPolarity === 'detractor').length;
  const totalCount = feedbacks.length;
  const npsScore = totalCount > 0 ? Math.round(((promotersCount - detractorsCount) / totalCount) * 100) : 0;

  const avgArtistry = (feedbacks.reduce((s, f) => s + f.ratingArtistry, 0) / (totalCount || 1)).toFixed(1);
  const avgCleanliness = (feedbacks.reduce((s, f) => s + f.ratingCleanliness, 0) / (totalCount || 1)).toFixed(1);
  const avgHospitality = (feedbacks.reduce((s, f) => s + f.ratingHospitality, 0) / (totalCount || 1)).toFixed(1);

  const filteredFeedbacks =
    filterPolarity === 'all'
      ? feedbacks
      : feedbacks.filter((f) => f.sentimentPolarity === filterPolarity);

  return (
    <div className="space-y-6 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs text-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#F3EDE2]">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-serif font-bold text-xl text-stone-900 flex items-center gap-2">
              <Heart className="w-5 h-5 text-[#8C2D4A]" />
              Guest Experience, CSAT & Net Promoter Score (NPS) Telemetry
            </h3>
            <Badge variant="gold" size="xs">
              Five-Star Index
            </Badge>
          </div>
          <p className="text-stone-500 mt-1">
            Real-time sentiment NLP analytics, multi-dimensional CSAT ratings, and rapid detractor recovery SLA workflows.
          </p>
        </div>

        {/* Aggregates */}
        <div className="flex items-center gap-3 text-center">
          <div className="p-2.5 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-0.5">
            <span className="text-[9px] uppercase font-bold text-stone-400 block">NPS Score</span>
            <strong className="font-serif text-xl font-bold text-[#8C2D4A]">+{npsScore}</strong>
          </div>

          <div className="p-2.5 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-0.5">
            <span className="text-[9px] uppercase font-bold text-stone-400 block">Artistry CSAT</span>
            <strong className="font-mono text-base font-bold text-emerald-700">{avgArtistry} ★</strong>
          </div>

          <div className="p-2.5 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-0.5">
            <span className="text-[9px] uppercase font-bold text-stone-400 block">Asepsis Clean</span>
            <strong className="font-mono text-base font-bold text-[#D4AF37]">{avgCleanliness} ★</strong>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {[
          { id: 'all', label: `All Reviews (${totalCount})` },
          { id: 'promoter', label: `Promoters 9-10 ★ (${promotersCount})` },
          { id: 'detractor', label: `Escalations & Detractors (${detractorsCount})` },
        ].map((btn) => (
          <button
            type="button"
            key={btn.id}
            onClick={() => setFilterPolarity(btn.id)}
            className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer whitespace-nowrap ${
              filterPolarity === btn.id
                ? 'bg-[#8C2D4A] text-white shadow-2xs'
                : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
            }`}
          >
            {btn.label}
          </button>
        ))}
      </div>

      {/* Reviews List */}
      <div className="space-y-3">
        {filteredFeedbacks.map((fb) => (
          <div
            key={fb.id}
            className={`p-4 rounded-2xl border transition-all space-y-3 ${
              fb.sentimentPolarity === 'detractor'
                ? 'bg-rose-50/40 border-rose-200'
                : 'bg-[#FAF7F2] border-[#E8DFC8]'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="font-mono font-bold text-[#8C2D4A]">{fb.feedbackNumber}</span>
                <strong className="text-stone-900 font-bold text-xs">{fb.customerName}</strong>
                <Badge
                  variant={fb.sentimentPolarity === 'promoter' ? 'success' : 'danger'}
                  size="xs"
                >
                  NPS: {fb.npsScore}/10 ({fb.sentimentPolarity.toUpperCase()})
                </Badge>
              </div>

              <span className="text-[10px] text-stone-400 font-mono">
                {new Date(fb.submittedAt).toLocaleDateString()} • {fb.branchName}
              </span>
            </div>

            <p className="text-stone-800 text-xs leading-relaxed italic">
              "{fb.clientReviewText}"
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[10px] text-stone-500 pt-2 border-t border-stone-200/60">
              <div>Artistry: <strong className="text-stone-800">{fb.ratingArtistry} ★</strong></div>
              <div>Hospitality: <strong className="text-stone-800">{fb.ratingHospitality} ★</strong></div>
              <div>Cleanliness: <strong className="text-stone-800">{fb.ratingCleanliness} ★</strong></div>
              <div>Specialist: <strong className="text-stone-800">{fb.specialistName}</strong></div>
            </div>

            {fb.sentimentPolarity === 'detractor' && fb.resolutionStatus === 'escalated_to_manager' && (
              <div className="p-3 rounded-xl bg-white border border-rose-200 flex items-center justify-between">
                <div className="flex items-center gap-2 text-rose-800 font-semibold text-[11px]">
                  <AlertTriangle className="w-4 h-4 text-rose-600" />
                  <span>Escalated to Operations Manager. Callback SLA: Within 2 Hours.</span>
                </div>

                <Button
                  variant="primary"
                  size="xs"
                  onClick={() => onResolveDetractor?.(fb)}
                >
                  Remedy & Issue Voucher
                </Button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
