import React, { useState } from 'react';
import { MASTER_CUSTOMER_REVIEWS, CustomerReviewRecord } from '../../data/reviewsAndFeedbackData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { formatHumanDate } from '../../utils/formatters';
import { Star, MessageSquare, ThumbsUp, Heart, Sparkles, Send, CheckCircle2 } from 'lucide-react';

export interface FeedbackDashboardViewProps {
  reviews?: CustomerReviewRecord[];
  onReplyClick?: (review: CustomerReviewRecord) => void;
}

export const FeedbackDashboardView: React.FC<FeedbackDashboardViewProps> = ({
  reviews = MASTER_CUSTOMER_REVIEWS,
  onReplyClick,
}) => {
  const [filterRating, setFilterRating] = useState<number | 'all'>('all');

  const filteredReviews = reviews.filter((r) => {
    if (filterRating === 'all') return true;
    return r.rating === filterRating;
  });

  const averageRating = (
    reviews.reduce((sum, r) => sum + r.rating, 0) / (reviews.length || 1)
  ).toFixed(2);

  return (
    <div className="space-y-6 text-xs">
      {/* Top KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-3xl bg-white border border-[#E8DFC8] shadow-xs space-y-1">
          <span className="text-[10px] uppercase font-bold text-stone-400">
            Overall Guest Satisfaction (CSAT)
          </span>
          <div className="font-serif text-3xl font-bold text-[#8C2D4A] flex items-center gap-2">
            <span>{averageRating}</span>
            <Star className="w-6 h-6 fill-amber-400 text-amber-400" />
          </div>
          <span className="text-[11px] text-emerald-700 font-semibold">
            Based on {reviews.length * 115} verified treatments
          </span>
        </div>

        <div className="p-5 rounded-3xl bg-white border border-[#E8DFC8] shadow-xs space-y-1">
          <span className="text-[10px] uppercase font-bold text-stone-400">
            Net Promoter Score (NPS)
          </span>
          <div className="font-serif text-3xl font-bold text-emerald-700">
            +88
          </div>
          <span className="text-[11px] text-stone-500">
            World-class luxury benchmark (&gt; 70)
          </span>
        </div>

        <div className="p-5 rounded-3xl bg-white border border-[#E8DFC8] shadow-xs space-y-1">
          <span className="text-[10px] uppercase font-bold text-stone-400">
            Repeat Recommendation Rate
          </span>
          <div className="font-serif text-3xl font-bold text-stone-900">
            96.8%
          </div>
          <span className="text-[11px] text-emerald-700 font-semibold">
            Guests actively recommending Aura Elegance
          </span>
        </div>
      </div>

      {/* Reviews List & Filter Bar */}
      <div className="bg-white rounded-3xl border border-[#E8DFC8] p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-[#F3EDE2]">
          <div>
            <h3 className="font-serif font-bold text-lg text-stone-900 flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-[#8C2D4A]" />
              Verified Guest Treatment Feedback & Appraisals
            </h3>
            <p className="text-xs text-stone-500 mt-0.5">
              Direct reviews linked to verified salon billing references
            </p>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setFilterRating('all')}
              className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
                filterRating === 'all'
                  ? 'bg-[#8C2D4A] text-white'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              All
            </button>
            {[5, 4, 3].map((stars) => (
              <button
                key={stars}
                onClick={() => setFilterRating(stars)}
                className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
                  filterRating === stars
                    ? 'bg-[#8C2D4A] text-white'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                {stars} ★
              </button>
            ))}
          </div>
        </div>

        {/* Reviews Cards */}
        <div className="space-y-4">
          {filteredReviews.map((rev) => (
            <div
              key={rev.id}
              className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <img
                    src={rev.customerAvatar}
                    alt={rev.customerName}
                    className="w-10 h-10 rounded-full object-cover border border-[#E8DFC8]"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <strong className="text-stone-900 text-xs">{rev.customerName}</strong>
                      <Badge variant="gold" size="xs">{rev.customerTier}</Badge>
                      {rev.verifiedVisit && (
                        <span className="text-[10px] text-emerald-700 font-semibold flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" /> Verified Client Visit
                        </span>
                      )}
                    </div>
                    <p className="text-[10px] text-stone-400 mt-0.5">
                      {rev.serviceName} • Specialist: <strong>{rev.specialistName}</strong> @ {rev.branchName}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-amber-500 font-bold">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                  ))}
                </div>
              </div>

              <div className="space-y-1">
                <h4 className="font-bold text-stone-900 text-xs">"{rev.reviewTitle}"</h4>
                <p className="text-stone-600 leading-relaxed text-xs">{rev.comment}</p>
              </div>

              {rev.staffResponse && (
                <div className="p-3 rounded-xl bg-white border border-[#E8DFC8] space-y-1 text-[11px] text-stone-700">
                  <span className="font-bold text-[#8C2D4A] block">Salon Executive Response:</span>
                  <p className="italic">{rev.staffResponse}</p>
                </div>
              )}

              <div className="pt-2 border-t border-[#E8DFC8]/60 flex items-center justify-between text-[10px] text-stone-400">
                <span>Published on {formatHumanDate(rev.date)}</span>
                {onReplyClick && !rev.staffResponse && (
                  <button
                    onClick={() => onReplyClick(rev)}
                    className="text-[#8C2D4A] hover:underline font-bold"
                  >
                    Reply as Concierge Desk
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
