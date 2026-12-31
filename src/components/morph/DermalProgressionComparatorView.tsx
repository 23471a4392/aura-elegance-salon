import React, { useState } from 'react';
import { SAMPLE_DERMAL_TIMELINES, ClientDermalTimelineRecord, DermalMilestoneScan } from '../../data/skinAgeingData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  Sparkles,
  Layers,
  ArrowRight,
  CheckCircle2,
  FileCheck,
  Printer,
  Sliders
} from 'lucide-react';

export interface DermalProgressionComparatorViewProps {
  onOpenReportModal?: () => void;
}

export const DermalProgressionComparatorView: React.FC<DermalProgressionComparatorViewProps> = ({
  onOpenReportModal,
}) => {
  const [timeline, setTimeline] = useState<ClientDermalTimelineRecord>(SAMPLE_DERMAL_TIMELINES[0]);
  const [sliderPosition, setSliderPosition] = useState<number>(50); // 0% to 100%

  const baseline = timeline.milestoneScans[0];
  const finalScan = timeline.milestoneScans[timeline.milestoneScans.length - 1];

  const poreReduction = Math.round(
    ((baseline.poreVisibilityScorePercent - finalScan.poreVisibilityScorePercent) /
      baseline.poreVisibilityScorePercent) *
      100
  );

  const collagenBoost = Math.round(
    ((finalScan.collagenDensityScore - baseline.collagenDensityScore) /
      baseline.collagenDensityScore) *
      100
  );

  return (
    <div className="space-y-6 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs text-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#F3EDE2]">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-serif font-bold text-xl text-stone-900 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#8C2D4A]" />
              Chronological Biometric Skin Timeline & Multi-Spectral Progression
            </h3>
            <Badge variant="gold" size="xs">
              Canfield VISIA Precision
            </Badge>
          </div>
          <p className="text-stone-500 mt-1">
            Objective quantitative tracking of collagen neogenesis, melanin dispersion, and follicular diameter across 90 days.
          </p>
        </div>

        <Button
          variant="gold"
          size="sm"
          leftIcon={<FileCheck className="w-4 h-4" />}
          onClick={onOpenReportModal}
        >
          Generate Certified Clinical Report
        </Button>
      </div>

      {/* Metrics Banner */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-0.5 text-center">
          <span className="text-[9px] uppercase font-bold text-stone-400 block">Pore Diameter</span>
          <strong className="font-mono text-xl font-bold text-emerald-700">-{poreReduction}%</strong>
          <span className="text-[9px] text-stone-500 block">Tightened Ostia</span>
        </div>

        <div className="p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-0.5 text-center">
          <span className="text-[9px] uppercase font-bold text-stone-400 block">Collagen Density</span>
          <strong className="font-mono text-xl font-bold text-[#8C2D4A]">+{collagenBoost}%</strong>
          <span className="text-[9px] text-stone-500 block">Dermal Thickness</span>
        </div>

        <div className="p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-0.5 text-center">
          <span className="text-[9px] uppercase font-bold text-stone-400 block">Elasticity Modulus</span>
          <strong className="font-mono text-xl font-bold text-blue-700">64 kPa</strong>
          <span className="text-[9px] text-stone-500 block">Firm Stratum</span>
        </div>

        <div className="p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-0.5 text-center">
          <span className="text-[9px] uppercase font-bold text-stone-400 block">Melanin Index</span>
          <strong className="font-mono text-xl font-bold text-[#D4AF37]">14 Index</strong>
          <span className="text-[9px] text-stone-500 block">Even Glass Tone</span>
        </div>
      </div>

      {/* Split Comparison Slider Mockup */}
      <div className="space-y-2">
        <span className="font-bold text-stone-700 text-xs block">
          Interactive Split Comparison: Day 0 Baseline vs Day 90 Clinical Result:
        </span>

        <div className="relative rounded-3xl overflow-hidden border border-[#E8DFC8] shadow-md bg-stone-900 text-white p-6 min-h-[160px] flex items-center justify-between">
          <div className="w-1/2 pr-4 space-y-2">
            <Badge variant="stone" size="xs">Day 0 Baseline</Badge>
            <strong className="font-serif text-sm block text-stone-200">
              Solar Lentigines & Follicular Sebum
            </strong>
            <p className="text-[10px] text-stone-400 leading-relaxed">
              Pore Score: 74% • Melanin: 58 • Collagen: 48
            </p>
          </div>

          <div className="h-full w-px bg-[#D4AF37] absolute left-1/2 top-0 bottom-0 shadow-lg" />

          <div className="w-1/2 pl-6 space-y-2 text-right">
            <Badge variant="gold" size="xs">Day 90 Glass Skin</Badge>
            <strong className="font-serif text-sm block text-[#D4AF37]">
              Refined Pores & Flawless Luminosity
            </strong>
            <p className="text-[10px] text-stone-400 leading-relaxed">
              Pore Score: 18% • Melanin: 14 • Collagen: 89
            </p>
          </div>
        </div>
      </div>

      {/* Timeline Milestones Cards */}
      <div className="space-y-3">
        <span className="font-serif font-bold text-sm text-stone-900 block">
          Chronological Dermascope Scan Milestones
        </span>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {timeline.milestoneScans.map((scan) => (
            <div
              key={scan.milestoneDay}
              className="p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-1.5"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono font-bold text-xs text-[#8C2D4A]">
                  DAY {scan.milestoneDay}
                </span>
                <span className="text-[10px] text-stone-400 font-mono">
                  {scan.scanDate}
                </span>
              </div>

              <div className="space-y-0.5 text-[11px] text-stone-700 font-mono">
                <div>Pores: <strong>{scan.poreVisibilityScorePercent}%</strong></div>
                <div>Melanin: <strong>{scan.hyperpigmentationMelaninIndex}</strong></div>
                <div>Collagen: <strong className="text-emerald-700">{scan.collagenDensityScore}</strong></div>
              </div>

              <p className="text-[10px] text-stone-600 leading-relaxed pt-1 border-t border-stone-200">
                {scan.clinicalObservation}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
