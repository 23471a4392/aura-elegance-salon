import React, { useState } from 'react';
import { MASTER_ACOUSTIC_ZONES, DecibelZoneReading } from '../../data/acousticsData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  Volume2,
  VolumeX,
  Sliders,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  Activity,
  Plus
} from 'lucide-react';

export interface AcousticDecibelSensorViewProps {
  onOpenCarpetModal?: () => void;
}

export const AcousticDecibelSensorView: React.FC<AcousticDecibelSensorViewProps> = ({
  onOpenCarpetModal,
}) => {
  const [zones, setZones] = useState<DecibelZoneReading[]>(MASTER_ACOUSTIC_ZONES);

  return (
    <div className="space-y-6 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs text-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#F3EDE2]">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-serif font-bold text-xl text-stone-900 flex items-center gap-2">
              <Volume2 className="w-5 h-5 text-[#8C2D4A]" />
              Sanctuary Acoustic Architecture & Decibel Telemetry
            </h3>
            <Badge variant="gold" size="xs">
              RT60 &lt; 0.50s Certified
            </Badge>
          </div>
          <p className="text-stone-500 mt-1">
            Active acoustic absorption monitoring across Dyson blow-dry halls, bridal champagne suites, and soundproofed Shirodhara sanctuaries.
          </p>
        </div>

        <Button
          variant="gold"
          size="sm"
          leftIcon={<Sparkles className="w-4 h-4" />}
          onClick={onOpenCarpetModal}
        >
          Kashmiri Silk Carpet Care
        </Button>
      </div>

      {/* Zones Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {zones.map((zone) => {
          const isOverLimit = zone.currentDecibelDb > zone.targetMaxDbLimit;

          return (
            <div
              key={zone.zoneId}
              className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Badge variant={zone.status === 'whisper_quiet' ? 'purple' : 'success'} size="xs" withDot>
                    {zone.status === 'whisper_quiet' ? 'Whisper Quiet' : 'Acoustic Comfort'}
                  </Badge>
                  <span className="font-mono text-[10px] text-stone-400">
                    RT60: {zone.reverberationTimeRt60Seconds}s
                  </span>
                </div>

                <strong className="font-serif text-sm text-stone-900 block font-bold leading-snug">
                  {zone.zoneName}
                </strong>

                <div className="p-3 bg-white rounded-xl border border-[#E8DFC8] text-center space-y-0.5">
                  <span className="font-mono text-2xl font-bold text-stone-900">
                    {zone.currentDecibelDb} <span className="text-xs text-stone-500">dB</span>
                  </span>
                  <span className="text-[10px] text-stone-400 block font-mono">
                    Limit Threshold: &lt; {zone.targetMaxDbLimit} dB
                  </span>
                </div>

                <p className="text-[11px] text-stone-600 leading-relaxed">
                  Mitigation: {zone.noiseMitigationAction}
                </p>
              </div>

              <div className="pt-2 border-t border-[#E8DFC8]/60 flex items-center justify-between text-[10px] text-stone-400 font-mono">
                <span>Sound Damping Baffles: Active</span>
                <span className="text-emerald-700 font-bold">100% In Spec ✓</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
