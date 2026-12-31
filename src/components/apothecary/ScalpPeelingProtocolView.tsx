import React, { useState } from 'react';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  Sparkles,
  Droplets,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Play,
  RotateCcw
} from 'lucide-react';

export const ScalpPeelingProtocolView: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [timerSeconds, setTimerSeconds] = useState(900); // 15 mins
  const [isTimerRunning, setIsTimerRunning] = useState(false);

  const steps = [
    {
      title: 'Tri-Parting & Micro-Camera Dermoscopy',
      desc: 'Inspect follicular hyperkeratosis, sebum plugs, and erythema under 200x polarized trichoscope lens.',
      duration: '5 Mins',
    },
    {
      title: 'Enzymatic Ferulic & Salicylic Peel Application',
      desc: 'Section hair into 0.5cm ribbons. Apply cold-pressed enzymatic exfoliant with medical silicone applicator.',
      duration: '10 Mins',
    },
    {
      title: 'Micro-Mist Ozone Steam Infusion (38°C)',
      desc: 'Activate ultrasonic mist to soften follicular sebum plugs without thermal cuticle stress.',
      duration: '15 Mins',
    },
    {
      title: 'Ice-Cold Apple Cider & Rosemary Acidic Rinse',
      desc: 'Flash rinse with pH 4.0 botanical vinegar to re-seal cuticle scales and lock in cortex hydration.',
      duration: '5 Mins',
    },
  ];

  return (
    <div className="space-y-6 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs text-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#F3EDE2]">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-serif font-bold text-xl text-stone-900 flex items-center gap-2">
              <Droplets className="w-5 h-5 text-[#8C2D4A]" />
              Trichological Scalp Peeling & Ozone Steam Protocol
            </h3>
            <Badge variant="gold" size="xs">
              Clinical Trichology
            </Badge>
          </div>
          <p className="text-stone-500 mt-1">
            Standardized 4-stage follicular detox protocol eliminating buildup, stubborn dandruff, and product residue.
          </p>
        </div>

        {/* Stopwatch */}
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-stone-900 text-white flex items-center gap-3">
            <div className="space-y-0.5 text-center">
              <span className="text-[9px] uppercase font-bold text-stone-400 block">Steam Timer</span>
              <strong className="font-mono text-base font-bold text-[#D4AF37]">
                {Math.floor(timerSeconds / 60)}:{(timerSeconds % 60).toString().padStart(2, '0')}
              </strong>
            </div>

            <Button
              variant="gold"
              size="xs"
              onClick={() => setIsTimerRunning(!isTimerRunning)}
            >
              {isTimerRunning ? 'Pause' : 'Start'}
            </Button>
          </div>
        </div>
      </div>

      {/* Steps Sequence */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {steps.map((step, idx) => {
          const isCurrent = activeStep === idx;
          const isPassed = activeStep > idx;

          return (
            <div
              key={idx}
              onClick={() => setActiveStep(idx)}
              className={`p-4 rounded-2xl border cursor-pointer transition-all space-y-2 flex flex-col justify-between ${
                isCurrent
                  ? 'bg-[#FAF7F2] border-[#8C2D4A] ring-1 ring-[#8C2D4A] shadow-xs'
                  : isPassed
                  ? 'bg-emerald-50/40 border-emerald-200'
                  : 'bg-white border-[#E8DFC8]'
              }`}
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-xs text-[#8C2D4A]">
                    STAGE 0{idx + 1}
                  </span>
                  <Badge variant={isPassed ? 'success' : isCurrent ? 'gold' : 'stone'} size="xs">
                    {step.duration}
                  </Badge>
                </div>

                <strong className="font-serif text-xs text-stone-900 block font-bold leading-tight">
                  {step.title}
                </strong>
                <p className="text-[11px] text-stone-600 leading-relaxed">
                  {step.desc}
                </p>
              </div>

              <div className="pt-2 border-t border-[#E8DFC8]/60 flex items-center justify-between text-[10px]">
                <span className={isPassed ? 'text-emerald-700 font-bold' : 'text-stone-400'}>
                  {isPassed ? 'Completed ✓' : isCurrent ? 'Active Stage' : 'Pending'}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
