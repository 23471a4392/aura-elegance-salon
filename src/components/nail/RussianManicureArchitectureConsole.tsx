import React, { useState } from 'react';
import { RUSSIAN_EFILE_BITS, RussianManicureBitSpec } from '../../data/podologyData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { formatINR } from '../../utils/formatters';
import {
  Sparkles,
  Zap,
  Gauge,
  CheckCircle2,
  Layers,
  Crown,
  Scissors
} from 'lucide-react';

export const RussianManicureArchitectureConsole: React.FC = () => {
  const [selectedBit, setSelectedBit] = useState<RussianManicureBitSpec>(RUSSIAN_EFILE_BITS[0]);
  const [rpmSpeed, setRpmSpeed] = useState<number>(18000);
  const [biabApexStructure, setBiabApexStructure] = useState<'natural_overlay' | 'c_curve_reinforce' | 'ballerina_sculpt'>('c_curve_reinforce');

  return (
    <div className="space-y-6 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs text-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#F3EDE2]">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-serif font-bold text-xl text-stone-900 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#8C2D4A]" />
              Russian Dry E-File Manicure & Apex Architecture
            </h3>
            <Badge variant="gold" size="xs">
              Zero-Cuticle Cleanse
            </Badge>
          </div>
          <p className="text-stone-500 mt-1">
            Precision diamond micromotor cuticle sculpting and BIAB (Builder in a Bottle) stress-point apex reinforcement.
          </p>
        </div>

        <Badge variant="stone" size="xs">
          4-Week Glass Finish
        </Badge>
      </div>

      {/* Diamond E-File Bits Selector */}
      <div className="space-y-3">
        <h4 className="font-serif font-bold text-sm text-stone-900">
          Diamond E-File Bit Geometry & RPM Limits
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {RUSSIAN_EFILE_BITS.map((bit) => {
            const isSelected = selectedBit.bitCode === bit.bitCode;

            return (
              <button
                type="button"
                key={bit.bitCode}
                onClick={() => {
                  setSelectedBit(bit);
                  setRpmSpeed(bit.maxSafeRPM);
                }}
                className={`p-4 rounded-2xl border text-left transition-all cursor-pointer space-y-2 ${
                  isSelected
                    ? 'bg-[#FAF7F2] border-[#8C2D4A] shadow-xs'
                    : 'bg-white border-[#E8DFC8] hover:border-stone-400'
                }`}
              >
                <div className="flex items-center justify-between">
                  <Badge variant={bit.gritColor.includes('Red') ? 'danger' : 'gold'} size="xs">
                    {bit.gritColor}
                  </Badge>
                  <span className="font-mono text-[10px] text-stone-400 font-bold">
                    Max: {bit.maxSafeRPM.toLocaleString()} RPM
                  </span>
                </div>

                <strong className="font-serif font-bold text-stone-900 text-sm block">
                  {bit.name}
                </strong>
                <span className="text-[10px] text-stone-500 block">
                  Angle of Attack: <strong>{bit.angleToNailPlateDegrees}°</strong> to nail plate
                </span>

                <p className="text-stone-600 text-[11px] leading-relaxed">
                  {bit.clinicalPurpose}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Micromotor Speed & Apex Architecture Matrix */}
      <div className="p-5 rounded-2xl bg-stone-900 text-white space-y-4 shadow-md">
        <div className="flex items-center justify-between border-b border-stone-800 pb-3">
          <div className="flex items-center gap-2">
            <Gauge className="w-5 h-5 text-[#D4AF37]" />
            <span className="font-serif font-bold text-sm text-[#D4AF37]">
              Marathon Micromotor RPM Speed Controller
            </span>
          </div>

          <span className="font-mono text-base font-bold text-[#D4AF37]">
            {rpmSpeed.toLocaleString()} RPM
          </span>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-[11px] text-stone-400">
            <span>5,000 RPM (Buffing)</span>
            <span>Operating Speed: {rpmSpeed.toLocaleString()} RPM</span>
            <span>Safety Limit: {selectedBit.maxSafeRPM.toLocaleString()} RPM</span>
          </div>
          <input
            type="range"
            min="5000"
            max={selectedBit.maxSafeRPM}
            step="1000"
            value={rpmSpeed}
            onChange={(e) => setRpmSpeed(Number(e.target.value))}
            className="w-full accent-[#D4AF37] cursor-pointer"
          />
        </div>

        {/* BIAB Architecture Selection */}
        <div className="pt-3 border-t border-stone-800 space-y-2">
          <span className="text-stone-400 text-[10px] uppercase font-bold block">
            Builder In A Bottle (BIAB) Apex Structural Profile:
          </span>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
            {[
              { id: 'natural_overlay', name: 'Natural Flawless Overlay', desc: 'Flat natural alignment, 1.2mm center apex.' },
              { id: 'c_curve_reinforce', name: 'Deep C-Curve Stress Arch', desc: 'Prevents snapping on long nail beds, 2.0mm reinforced center.' },
              { id: 'ballerina_sculpt', name: 'High-Impact Sculpting', desc: 'Maximum durability for square/coffin extensions with fiber.' },
            ].map((prof) => (
              <button
                type="button"
                key={prof.id}
                onClick={() => setBiabApexStructure(prof.id as any)}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                  biabApexStructure === prof.id
                    ? 'bg-stone-800 border-[#D4AF37] text-white shadow-xs'
                    : 'bg-stone-800/40 border-stone-700 text-stone-300 hover:border-stone-500'
                }`}
              >
                <strong className="block text-xs text-white">{prof.name}</strong>
                <p className="text-[10px] text-stone-400 mt-1">{prof.desc}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
