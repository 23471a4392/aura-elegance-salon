import React from 'react';
import { SAMPLE_PHOTOTRICHOGRAM_SCANS, FollicularPhototrichogramScan } from '../../data/microbiomeData';
import { Modal } from '../ui/Modal';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  Activity,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Printer
} from 'lucide-react';

export interface PhototrichogramDensityAnalyzerModalProps {
  isOpen: boolean;
  onClose: () => void;
  scan?: FollicularPhototrichogramScan;
}

export const PhototrichogramDensityAnalyzerModal: React.FC<PhototrichogramDensityAnalyzerModalProps> = ({
  isOpen,
  onClose,
  scan = SAMPLE_PHOTOTRICHOGRAM_SCANS[0],
}) => {
  if (!isOpen) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="lg"
      title="Digital Phototrichogram & Follicular Unit Density Analysis"
      subtitle="High-Magnification Polarized Dermascope Follicular Telemetry (Canfield Epiluminescence)"
    >
      <div className="space-y-6 text-xs text-stone-800">
        {/* Metric Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-3 bg-[#FAF7F2] rounded-2xl border border-[#E8DFC8] text-center space-y-0.5">
            <span className="text-[9px] uppercase font-bold text-stone-400 block">Follicular Density</span>
            <strong className="font-mono text-xl font-bold text-[#8C2D4A] block">
              {scan.folliclesPerSqCm} <span className="text-xs">FU/cm²</span>
            </strong>
            <span className="text-[9px] text-emerald-700 font-medium">Optimal Density</span>
          </div>

          <div className="p-3 bg-[#FAF7F2] rounded-2xl border border-[#E8DFC8] text-center space-y-0.5">
            <span className="text-[9px] uppercase font-bold text-stone-400 block">Anagen Growth</span>
            <strong className="font-mono text-xl font-bold text-emerald-700 block">
              {scan.anagenGrowthPhasePercent}%
            </strong>
            <span className="text-[9px] text-stone-500">Active Bulbs</span>
          </div>

          <div className="p-3 bg-[#FAF7F2] rounded-2xl border border-[#E8DFC8] text-center space-y-0.5">
            <span className="text-[9px] uppercase font-bold text-stone-400 block">Telogen Shedding</span>
            <strong className="font-mono text-xl font-bold text-blue-700 block">
              {scan.telogenSheddingPhasePercent}%
            </strong>
            <span className="text-[9px] text-stone-500">Normal Range</span>
          </div>

          <div className="p-3 bg-[#FAF7F2] rounded-2xl border border-[#E8DFC8] text-center space-y-0.5">
            <span className="text-[9px] uppercase font-bold text-stone-400 block">Shaft Caliber</span>
            <strong className="font-mono text-xl font-bold text-stone-900 block">
              {scan.averageShaftDiameterMicrons} µm
            </strong>
            <span className="text-[9px] text-stone-500">Terminal Hair</span>
          </div>
        </div>

        {/* Trichogram Inspection Summary */}
        <div className="p-4 rounded-xl bg-white border border-[#E8DFC8] space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-bold text-stone-900 text-xs">
              Terminal-to-Vellus Hair Shaft Ratio:
            </span>
            <strong className="font-mono text-base font-bold text-[#8C2D4A]">
              {scan.terminalToVellusRatio}
            </strong>
          </div>
          <p className="text-[11px] text-stone-600 leading-relaxed">
            Zero sign of androgenic follicular miniaturization. 82% of units contain healthy 2-hair and 3-hair follicular groupings with robust inner root sheath anchoring.
          </p>
        </div>

        <div className="flex items-center justify-between text-[11px] text-stone-500">
          <span>Diagnosing Trichologist: <strong>{scan.diagnosingTrichologist}</strong></span>
          <span className="font-mono text-emerald-700 font-bold">Dermascope Calibrated ✓</span>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-stone-200">
          <Button
            variant="outline"
            size="sm"
            leftIcon={<Printer className="w-4 h-4" />}
            onClick={() => window.print()}
          >
            Print Trichogram Scan
          </Button>

          <Button variant="primary" size="sm" onClick={onClose}>
            Close Analysis
          </Button>
        </div>
      </div>
    </Modal>
  );
};
