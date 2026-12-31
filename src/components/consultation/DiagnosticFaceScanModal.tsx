import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { formatINR } from '../../utils/formatters';
import {
  Scan,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Activity,
  Droplets,
  Sun,
  Shield,
  Layers,
  ArrowRight,
  Camera
} from 'lucide-react';

export interface DiagnosticFaceScanModalProps {
  isOpen: boolean;
  onClose: () => void;
  customerName?: string;
  onApplyPrescription?: (treatmentIds: string[]) => void;
}

export const DiagnosticFaceScanModal: React.FC<DiagnosticFaceScanModalProps> = ({
  isOpen,
  onClose,
  customerName = 'Ananya Reddy',
  onApplyPrescription,
}) => {
  const [scanState, setScanState] = useState<'ready' | 'scanning' | 'complete'>('complete');
  const [activeZone, setActiveZone] = useState<'forehead' | 'cheeks' | 't_zone' | 'jawline'>('t_zone');

  if (!isOpen) return null;

  const startScanSimulation = () => {
    setScanState('scanning');
    setTimeout(() => {
      setScanState('complete');
    }, 2000);
  };

  const dermalParameters = [
    {
      name: 'Epidermal Hydration',
      value: 38,
      status: 'Dehydrated',
      color: 'rose',
      icon: Droplets,
      insight: 'Sub-surface moisture deficient in cheek & orbital perimeter. Requires hyaluronic acid infusion.',
    },
    {
      name: 'T-Zone Sebum Density',
      value: 74,
      status: 'Elevated Oiliness',
      color: 'amber',
      icon: Activity,
      insight: 'Hyperactive sebaceous production on nasal bridge and forehead. Salicylic acid clarifying indicated.',
    },
    {
      name: 'Pore Volume & Congestion',
      value: 62,
      status: 'Moderate Impaction',
      color: 'amber',
      icon: Scan,
      insight: 'Follicular keratinization and micro-comedones around chin. Medical vortex extraction recommended.',
    },
    {
      name: 'UV Melanin Index',
      value: 41,
      status: 'Mild Sun Pigmentation',
      color: 'emerald',
      icon: Sun,
      insight: 'Superficial epidermal pigment patches consistent with Fitzpatrick Phototype III. Carbon laser indicated.',
    },
    {
      name: 'Skin Barrier Resiliency',
      value: 82,
      status: 'Robust Integrity',
      color: 'emerald',
      icon: Shield,
      insight: 'Stratum corneum lipid barrier is healthy with low transepidermal water loss. Tolerant of chemical peels.',
    },
  ];

  const prescribedTreatments = [
    {
      id: 'srv-hydra-md',
      title: 'HydraFacial Platinum MD Medical Deep Cleanse',
      category: 'Clinical Aesthetic',
      duration: '75 mins',
      price: 7500,
      reason: 'Addresses elevated sebum & decongests micro-comedones via painless vortex suction.',
    },
    {
      id: 'srv-carbon-peel',
      title: 'Q-Switched Spectra Carbon Laser Peel',
      category: 'Laser & Dermal',
      duration: '45 mins',
      price: 6500,
      reason: 'Targets melanin clusters and shrinks enlarged pore volume via 1064nm photo-acoustic acoustic pulses.',
    },
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="2xl"
      title="Multi-Spectral Dermal & Skin Barrier Diagnostic Scan"
      subtitle={`AI-assisted biometric diagnostic analysis for ${customerName}`}
    >
      <div className="space-y-6 text-xs text-stone-800">
        {scanState === 'scanning' ? (
          <div className="py-20 text-center space-y-4">
            <div className="w-16 h-16 border-4 border-[#8C2D4A] border-t-transparent rounded-full animate-spin mx-auto" />
            <div className="space-y-1">
              <h4 className="font-serif font-bold text-base text-stone-900">
                Capturing Multi-Spectral Polarized Images...
              </h4>
              <p className="text-stone-500">
                Mapping RGB colorimetry, cross-polarized dermal melanin, and UV fluorescence.
              </p>
            </div>
          </div>
        ) : (
          <>
            {/* Top Analysis Header */}
            <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-gradient-to-br from-[#8C2D4A] to-[#D4AF37] text-white">
                  <Scan className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <strong className="font-serif text-base text-stone-900">
                      Overall Skin Health Index: 71 / 100
                    </strong>
                    <Badge variant="gold" size="xs">
                      Fitzpatrick Phototype III
                    </Badge>
                  </div>
                  <p className="text-stone-500 text-[11px]">
                    Skin Type: Combination (Oily T-Zone with Dehydrated Cheeks) • Scan Date: Today
                  </p>
                </div>
              </div>

              <Button
                variant="outline"
                size="sm"
                leftIcon={<Camera className="w-4 h-4" />}
                onClick={startScanSimulation}
              >
                Re-Calibrate Scan
              </Button>
            </div>

            {/* Dermal Biomarkers Progress Bars */}
            <div className="space-y-3">
              <h4 className="font-serif font-bold text-sm text-stone-900 flex items-center justify-between">
                <span>Dermal Biomarkers & Quantitative Metrics</span>
                <span className="text-[11px] text-stone-400 font-sans font-normal">
                  Hospital-grade optical spectroscopic telemetry
                </span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {dermalParameters.map((param, idx) => {
                  const Icon = param.icon;
                  return (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-white border border-[#E8DFC8] space-y-2 hover:border-[#8C2D4A]/40 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-stone-900 flex items-center gap-1.5">
                          <Icon className="w-3.5 h-3.5 text-[#8C2D4A]" />
                          {param.name}
                        </span>
                        <Badge
                          variant={param.color === 'emerald' ? 'success' : param.color === 'amber' ? 'warning' : 'danger'}
                          size="xs"
                        >
                          {param.status}
                        </Badge>
                      </div>

                      <div className="space-y-1">
                        <div className="flex justify-between text-[11px]">
                          <span className="text-stone-400">Index Score:</span>
                          <span className="font-mono font-bold">{param.value}%</span>
                        </div>
                        <div className="w-full bg-stone-100 h-2 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              param.color === 'emerald'
                                ? 'bg-emerald-600'
                                : param.color === 'amber'
                                ? 'bg-amber-500'
                                : 'bg-rose-600'
                            }`}
                            style={{ width: `${param.value}%` }}
                          />
                        </div>
                      </div>

                      <p className="text-[10px] text-stone-500 leading-relaxed">
                        {param.insight}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Prescribed Clinical Treatments */}
            <div className="p-4 rounded-xl bg-stone-900 text-white space-y-3">
              <div className="flex items-center justify-between border-b border-stone-800 pb-2">
                <span className="font-serif font-bold text-sm text-[#D4AF37] flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" />
                  Prescribed Clinical Treatment Regimen
                </span>
                <span className="text-[10px] text-stone-400 font-mono">
                  Curated for Immediate Radiance & Cellular Repair
                </span>
              </div>

              <div className="space-y-2">
                {prescribedTreatments.map((treatment) => (
                  <div
                    key={treatment.id}
                    className="p-3 rounded-lg bg-stone-800/80 border border-stone-700 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <strong className="text-white text-xs">{treatment.title}</strong>
                        <Badge variant="stone" size="xs">
                          {treatment.duration}
                        </Badge>
                      </div>
                      <p className="text-[11px] text-stone-300">
                        {treatment.reason}
                      </p>
                    </div>

                    <div className="text-right shrink-0">
                      <div className="font-mono font-bold text-[#D4AF37] text-sm">
                        {formatINR(treatment.price)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-stone-800">
                <div className="text-[11px] text-stone-300">
                  Combined Treatment Duration: <strong>120 mins</strong> • Total Regimen: <strong>{formatINR(14000)}</strong>
                </div>

                <Button
                  variant="gold"
                  size="sm"
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                  onClick={() => {
                    onApplyPrescription?.(prescribedTreatments.map((t) => t.id));
                    alert('Clinical regimen loaded into booking concierge!');
                    onClose();
                  }}
                >
                  Book Prescribed Regimen
                </Button>
              </div>
            </div>
          </>
        )}
      </div>
    </Modal>
  );
};
