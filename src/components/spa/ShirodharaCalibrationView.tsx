import React, { useState } from 'react';
import { AYURVEDIC_HERBAL_OILS, HerbalOilFormulation } from '../../data/spaTherapyData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { formatINR } from '../../utils/formatters';
import {
  Droplets,
  Flame,
  Clock,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  ShieldCheck,
  Activity,
  HeartPulse
} from 'lucide-react';

export interface ShirodharaCalibrationViewProps {
  clientName?: string;
  therapistName?: string;
}

export const ShirodharaCalibrationView: React.FC<ShirodharaCalibrationViewProps> = ({
  clientName = 'Ananya Reddy',
  therapistName = 'Priya Sundaram (Ayurvedic Master Therapist)',
}) => {
  const [selectedOil, setSelectedOil] = useState<HerbalOilFormulation>(AYURVEDIC_HERBAL_OILS[0]);
  const [currentTemp, setCurrentTemp] = useState<number>(selectedOil.recommendedInfusionTempCelsius);
  const [flowRate, setFlowRate] = useState<number>(selectedOil.flowRateMlPerMin);
  const [oscillationSpeed, setOscillationSpeed] = useState<'gentle_rhythm' | 'meditative_slow' | 'stationary_focus'>('meditative_slow');
  const [isSessionRunning, setIsSessionRunning] = useState<boolean>(false);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(1420); // 23 mins in

  const formatTimer = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remaining = secs % 60;
    return `${String(mins).padStart(2, '0')}:${String(remaining).padStart(2, '0')}`;
  };

  const totalSessionSecs = selectedOil.sessionDurationMinutes * 60;
  const progressPercent = Math.min(100, Math.round((elapsedSeconds / totalSessionSecs) * 100));

  return (
    <div className="space-y-6 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs text-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#F3EDE2]">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-serif font-bold text-xl text-stone-900 flex items-center gap-2">
              <Droplets className="w-5 h-5 text-[#8C2D4A]" />
              Shirodhara Scalp Stream Telemetry & Calibration
            </h3>
            <Badge variant="gold" size="xs">
              Panchakarma Protocol
            </Badge>
          </div>
          <p className="text-stone-500 mt-1">
            Precision warm herbal oil stream calibration on Sthapani Marma (Third Eye) for patron <strong>{clientName}</strong>. Attending: <strong>{therapistName}</strong>.
          </p>
        </div>

        <div className="font-serif font-bold text-lg text-[#8C2D4A]">
          {formatINR(selectedOil.priceINR)}
        </div>
      </div>

      {/* Tailam Formulation Selection */}
      <div className="space-y-3">
        <h4 className="font-serif font-bold text-sm text-stone-900">
          Medicated Herbal Tailam Selection
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {AYURVEDIC_HERBAL_OILS.map((oil) => {
            const isSelected = selectedOil.id === oil.id;

            return (
              <button
                type="button"
                key={oil.id}
                onClick={() => {
                  setSelectedOil(oil);
                  setCurrentTemp(oil.recommendedInfusionTempCelsius);
                  setFlowRate(oil.flowRateMlPerMin);
                }}
                className={`p-4 rounded-2xl border text-left transition-all cursor-pointer space-y-2 ${
                  isSelected
                    ? 'bg-[#FAF7F2] border-[#8C2D4A] shadow-xs'
                    : 'bg-white border-[#E8DFC8] hover:border-stone-400'
                }`}
              >
                <div className="flex items-center justify-between">
                  <Badge variant={isSelected ? 'gold' : 'stone'} size="xs">
                    {oil.ayurvedicDoshaTarget}
                  </Badge>
                  <span className="font-mono text-[10px] text-stone-400 font-bold">
                    {oil.sessionDurationMinutes} mins
                  </span>
                </div>

                <strong className="font-serif font-bold text-stone-900 text-sm block">
                  {oil.name}
                </strong>
                <span className="text-[10px] text-stone-500 italic block">
                  Sanskrit: {oil.sanskritName} • Base: {oil.baseOil}
                </span>

                <p className="text-stone-600 text-[11px] leading-relaxed">
                  {oil.therapeuticIndications}
                </p>

                <div className="pt-2 border-t border-[#E8DFC8]/60 flex flex-wrap gap-1">
                  {oil.activeHerbs.map((h, i) => (
                    <span key={i} className="text-[9px] px-1.5 py-0.5 rounded bg-white border border-[#E8DFC8] text-stone-700 font-medium">
                      {h}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Stream Telemetry Console */}
      <div className="p-5 rounded-2xl bg-stone-900 text-white space-y-4 shadow-md">
        <div className="flex items-center justify-between border-b border-stone-800 pb-3">
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-[#D4AF37]" />
            <span className="font-serif font-bold text-sm text-[#D4AF37]">
              Continuous Stream Sensor Telemetry & Copper Urli Calibration
            </span>
          </div>

          <Badge variant="stone" size="xs">
            {isSessionRunning ? 'STREAM ACTIVE ⚡' : 'STANDBY PAUSED'}
          </Badge>
        </div>

        {/* Controls Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Temperature Sensor Control */}
          <div className="p-3 rounded-xl bg-stone-800/90 border border-stone-700 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-stone-400 text-[10px] uppercase font-bold flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-amber-400" />
                Infusion Temperature
              </span>
              <span className="font-mono text-base font-bold text-amber-400">
                {currentTemp.toFixed(1)}°C
              </span>
            </div>

            <input
              type="range"
              min="36.0"
              max="41.0"
              step="0.5"
              value={currentTemp}
              onChange={(e) => setCurrentTemp(Number(e.target.value))}
              className="w-full accent-[#D4AF37] cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-stone-400">
              <span>36.0°C (Cooling)</span>
              <span>Target: {selectedOil.recommendedInfusionTempCelsius}°C</span>
              <span>41.0°C (Deep Heat)</span>
            </div>
          </div>

          {/* Flow Rate Control */}
          <div className="p-3 rounded-xl bg-stone-800/90 border border-stone-700 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-stone-400 text-[10px] uppercase font-bold flex items-center gap-1">
                <Droplets className="w-3.5 h-3.5 text-blue-400" />
                Copper Pot Flow Rate
              </span>
              <span className="font-mono text-base font-bold text-blue-400">
                {flowRate} ml/min
              </span>
            </div>

            <input
              type="range"
              min="100"
              max="200"
              step="10"
              value={flowRate}
              onChange={(e) => setFlowRate(Number(e.target.value))}
              className="w-full accent-blue-400 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-stone-400">
              <span>100 ml (Micro-Stream)</span>
              <span>150 ml (Standard)</span>
              <span>200 ml (Heavy)</span>
            </div>
          </div>

          {/* Oscillation Movement Arc */}
          <div className="p-3 rounded-xl bg-stone-800/90 border border-stone-700 space-y-2">
            <span className="text-stone-400 text-[10px] uppercase font-bold block">
              Oscillating Arc Motion
            </span>
            <div className="grid grid-cols-1 gap-1">
              {[
                { id: 'meditative_slow', label: '12cm Lateral Arc (6 cycles/min)' },
                { id: 'gentle_rhythm', label: '8cm Rapid Arc (12 cycles/min)' },
                { id: 'stationary_focus', label: 'Stationary Ajna Focus (Third Eye)' },
              ].map((opt) => (
                <button
                  type="button"
                  key={opt.id}
                  onClick={() => setOscillationSpeed(opt.id as any)}
                  className={`px-2 py-1 rounded text-left text-[10px] transition-all cursor-pointer ${
                    oscillationSpeed === opt.id
                      ? 'bg-[#8C2D4A] text-white font-bold'
                      : 'bg-stone-700/60 text-stone-300 hover:bg-stone-700'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Digital Session Stopwatch Bar */}
        <div className="p-4 rounded-xl bg-stone-950 border border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 w-full sm:w-1/2">
            <div className="flex justify-between font-mono text-xs">
              <span className="text-stone-400">Session Elapsed:</span>
              <span className="font-bold text-[#D4AF37]">
                {formatTimer(elapsedSeconds)} / {formatTimer(totalSessionSecs)}
              </span>
            </div>
            <div className="w-full bg-stone-800 h-2 rounded-full overflow-hidden">
              <div
                className="bg-gradient-to-r from-[#D4AF37] to-[#8C2D4A] h-full rounded-full transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant={isSessionRunning ? 'outline' : 'gold'}
              size="sm"
              leftIcon={isSessionRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              onClick={() => setIsSessionRunning(!isSessionRunning)}
            >
              {isSessionRunning ? 'Pause Stream' : 'Begin Continuous Stream'}
            </Button>

            <Button
              variant="outline"
              size="sm"
              leftIcon={<RotateCcw className="w-4 h-4" />}
              onClick={() => setElapsedSeconds(0)}
            >
              Reset
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
