import React, { useState } from 'react';
import { PRESET_RITUAL_PLANS, BespokeRitualPlan } from '../../data/aiStylistData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { formatINR } from '../../utils/formatters';
import {
  Sparkles,
  Calendar,
  Clock,
  CheckCircle2,
  ChevronRight,
  Heart,
  FileCheck
} from 'lucide-react';

export interface BespokeRitualRecommenderViewProps {
  onReservePlan?: (plan: BespokeRitualPlan) => void;
}

export const BespokeRitualRecommenderView: React.FC<BespokeRitualRecommenderViewProps> = ({
  onReservePlan,
}) => {
  const [selectedPlan, setSelectedPlan] = useState<BespokeRitualPlan>(PRESET_RITUAL_PLANS[0]);

  return (
    <div className="space-y-6 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs text-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#F3EDE2]">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-serif font-bold text-xl text-stone-900 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#8C2D4A]" />
              AI Bespoke Multi-Week Ritual Curator
            </h3>
            <Badge variant="gold" size="xs">
              Algorithmic Prescription
            </Badge>
          </div>
          <p className="text-stone-500 mt-1">
            Personalized treatment sequences structured across weeks to achieve cumulative cellular glow and cortical bond recovery.
          </p>
        </div>

        <div className="font-serif font-bold text-xl text-[#8C2D4A]">
          {formatINR(selectedPlan.totalEstimatedINR)}
        </div>
      </div>

      {/* Plan Selector Pills */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {PRESET_RITUAL_PLANS.map((plan) => {
          const isSelected = selectedPlan.id === plan.id;

          return (
            <button
              type="button"
              key={plan.id}
              onClick={() => setSelectedPlan(plan)}
              className={`p-4 rounded-2xl border text-left transition-all cursor-pointer space-y-2 ${
                isSelected
                  ? 'bg-[#FAF7F2] border-[#8C2D4A] shadow-xs ring-1 ring-[#8C2D4A]'
                  : 'bg-white border-[#E8DFC8] hover:border-stone-400'
              }`}
            >
              <div className="flex items-center justify-between">
                <Badge variant={isSelected ? 'gold' : 'stone'} size="xs">
                  {plan.durationWeeks} Weeks Journey
                </Badge>
                <span className="font-mono font-bold text-sm text-[#8C2D4A]">
                  {formatINR(plan.totalEstimatedINR)}
                </span>
              </div>

              <strong className="font-serif font-bold text-sm text-stone-900 block">
                {plan.title}
              </strong>
              <p className="text-[11px] text-stone-600 leading-relaxed">
                Objective: {plan.targetObjective}
              </p>
            </button>
          );
        })}
      </div>

      {/* Timeline Steps */}
      <div className="p-5 rounded-2xl bg-stone-900 text-white space-y-4 shadow-md">
        <div className="flex items-center justify-between border-b border-stone-800 pb-3">
          <span className="font-serif font-bold text-sm text-[#D4AF37]">
            {selectedPlan.title} — Chronological Itinerary
          </span>
          <span className="text-[11px] text-stone-300 font-mono">
            {selectedPlan.recommendedSteps.length} Sequential Clinical Sessions
          </span>
        </div>

        <div className="space-y-3">
          {selectedPlan.recommendedSteps.map((step, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-xl bg-stone-800/80 border border-stone-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-xs text-[#D4AF37] px-2 py-0.5 rounded bg-stone-900">
                    WEEK {step.weekNumber}
                  </span>
                  <strong className="text-white text-xs font-serif">{step.title}</strong>
                </div>
                <p className="text-[11px] text-stone-300">
                  Ritual: <strong>{step.serviceName}</strong>
                </p>
                <p className="text-[10px] text-stone-400 leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="text-right shrink-0">
                <span className="font-mono font-bold text-xs text-white block">
                  {formatINR(step.estimatedCostINR)}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-stone-800">
          <span className="text-stone-400 text-[11px]">
            Includes complimentary patch testing, priority salon chair reservations, and progress skin scans.
          </span>

          <Button
            variant="gold"
            size="sm"
            leftIcon={<Calendar className="w-4 h-4" />}
            onClick={() => {
              onReservePlan?.(selectedPlan);
              alert(`Package "${selectedPlan.title}" reserved! Your concierge will schedule Week 1.`);
            }}
          >
            Reserve Curated Ritual Package
          </Button>
        </div>
      </div>
    </div>
  );
};
