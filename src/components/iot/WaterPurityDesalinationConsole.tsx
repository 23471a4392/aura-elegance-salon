import React, { useState } from 'react';
import { SAMPLE_DESALINATION_DATA, WaterDesalinationTelemetry } from '../../data/iotSensorsData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  Droplets,
  Zap,
  ShieldCheck,
  RotateCcw,
  CheckCircle2,
  Filter,
  Sparkles
} from 'lucide-react';

export const WaterPurityDesalinationConsole: React.FC = () => {
  const [data, setData] = useState<WaterDesalinationTelemetry>(SAMPLE_DESALINATION_DATA);
  const [isBackwashing, setIsBackwashing] = useState(false);

  const handleBackwash = () => {
    setIsBackwashing(true);
    setTimeout(() => {
      setIsBackwashing(false);
      alert('Resin bed backwash completed! Salt brine regenerated to 100%.');
      setData({ ...data, softenerResinSaltPercent: 98 });
    }, 1200);
  };

  return (
    <div className="space-y-6 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs text-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#F3EDE2]">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-serif font-bold text-xl text-stone-900 flex items-center gap-2">
              <Droplets className="w-5 h-5 text-[#8C2D4A]" />
              Reverse Osmosis Desalination & Ion-Exchange Softener Console
            </h3>
            <Badge variant="gold" size="xs">
              Medical Grade Filtration
            </Badge>
          </div>
          <p className="text-stone-500 mt-1">
            Zero-limescale softened water feeds all Takara shampoo chairs to prevent mineral crusting and amplify shampoo lather by 300%.
          </p>
        </div>

        <Badge variant="success" size="xs" withDot>
          Optimal Water Purity
        </Badge>
      </div>

      {/* Main Telemetry Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* TDS Reduction */}
        <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-2">
          <span className="text-[10px] text-stone-400 font-bold uppercase block">
            TDS Demineralization
          </span>
          <div className="flex items-end justify-between">
            <div>
              <span className="text-[10px] text-stone-500 block">Feed Raw Water</span>
              <strong className="font-mono text-base text-stone-700">{data.feedWaterTdsPpm} PPM</strong>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-stone-500 block">Permeate Pure</span>
              <strong className="font-mono text-2xl text-emerald-700 font-bold">{data.permeatePureWaterTdsPpm} PPM</strong>
            </div>
          </div>
          <div className="pt-2 border-t border-stone-200 text-[10px] text-stone-500 flex justify-between">
            <span>Rejection Efficiency:</span>
            <strong className="text-stone-800">{data.rejectionRatePercent}%</strong>
          </div>
        </div>

        {/* Softener Resin Salt */}
        <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-2">
          <span className="text-[10px] text-stone-400 font-bold uppercase block">
            Ion-Exchange Resin Salt Bed
          </span>
          <div className="space-y-1">
            <div className="flex justify-between">
              <span className="text-stone-500">Brine Tank Level</span>
              <strong className="font-mono text-base text-blue-700 font-bold">
                {data.softenerResinSaltPercent}%
              </strong>
            </div>
            <div className="w-full bg-stone-200 h-2 rounded-full overflow-hidden">
              <div
                className="bg-blue-600 h-full rounded-full"
                style={{ width: `${data.softenerResinSaltPercent}%` }}
              />
            </div>
          </div>
          <div className="pt-2 border-t border-stone-200 text-[10px] text-stone-500 flex justify-between">
            <span>Hardness Output:</span>
            <strong className="text-stone-800">3.2 °dH (Soft)</strong>
          </div>
        </div>

        {/* UV Dose */}
        <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-2">
          <span className="text-[10px] text-stone-400 font-bold uppercase block">
            Ultraviolet (UV) Bio-Sterilization
          </span>
          <div className="space-y-0.5">
            <span className="text-[10px] text-stone-500 block">UV-C Fluence Dose</span>
            <strong className="font-mono text-2xl text-[#8C2D4A] font-bold">
              {data.uvSterilizerDoseJoules} <span className="text-xs text-stone-500">mJ/cm²</span>
            </strong>
          </div>
          <div className="pt-2 border-t border-stone-200 text-[10px] text-stone-500 flex justify-between">
            <span>Pathogen Disinfection:</span>
            <strong className="text-emerald-700">99.999% (Log 5)</strong>
          </div>
        </div>
      </div>

      {/* Action Strip */}
      <div className="p-4 rounded-xl bg-stone-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-0.5">
          <span className="font-serif font-bold text-sm text-[#D4AF37] flex items-center gap-1.5">
            <Filter className="w-4 h-4" />
            Automatic Sand & Carbon Filter Backwash Cycle
          </span>
          <p className="text-[11px] text-stone-300">
            Flushes trapped colloidal silt and micro-particulates out of the multi-grade sand media.
          </p>
        </div>

        <Button
          variant="gold"
          size="sm"
          disabled={isBackwashing}
          leftIcon={<RotateCcw className={`w-4 h-4 ${isBackwashing ? 'animate-spin' : ''}`} />}
          onClick={handleBackwash}
        >
          {isBackwashing ? 'Flushing Media Bed...' : 'Initiate Media Backwash'}
        </Button>
      </div>
    </div>
  );
};
