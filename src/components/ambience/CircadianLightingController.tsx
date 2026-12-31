import React, { useState } from 'react';
import {
  SANCTUARY_LIGHTING_ZONES,
  LightingZoneConfig
} from '../../data/ambienceData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  Sun,
  Moon,
  Sparkles,
  Flame,
  CheckCircle2,
  Sliders,
  Eye
} from 'lucide-react';

export const CircadianLightingController: React.FC = () => {
  const [zones, setZones] = useState<LightingZoneConfig[]>(SANCTUARY_LIGHTING_ZONES);

  const updateZoneKelvin = (zoneId: string, kelvin: number) => {
    setZones(
      zones.map((z) => (z.zoneId === zoneId ? { ...z, colorTemperatureKelvin: kelvin } : z))
    );
  };

  const updateZoneLux = (zoneId: string, lux: number) => {
    setZones(
      zones.map((z) => (z.zoneId === zoneId ? { ...z, luxIntensityPercent: lux } : z))
    );
  };

  const setPreset = (zoneId: string, mode: LightingZoneConfig['presetMode'], k: number, lux: number) => {
    setZones(
      zones.map((z) =>
        z.zoneId === zoneId
          ? { ...z, presetMode: mode, colorTemperatureKelvin: k, luxIntensityPercent: lux }
          : z
      )
    );
  };

  return (
    <div className="space-y-6 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs text-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#F3EDE2]">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-serif font-bold text-xl text-stone-900 flex items-center gap-2">
              <Sun className="w-5 h-5 text-[#8C2D4A]" />
              Chronobiology & High CRI (98) Circadian Lighting Matrix
            </h3>
            <Badge variant="gold" size="xs">
              DALI-2 Protocol
            </Badge>
          </div>
          <p className="text-stone-500 mt-1">
            Independent color temperature & lux intensity telemetry per station to prevent hair color distortion and induce parasympathetic relaxation.
          </p>
        </div>

        <Badge variant="stone" size="xs">
          4 Independent DALI Zones
        </Badge>
      </div>

      {/* Zones Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {zones.map((zone) => (
          <div
            key={zone.zoneId}
            className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-4"
          >
            <div className="flex items-center justify-between">
              <div>
                <strong className="font-serif text-sm text-stone-900 block font-bold">
                  {zone.zoneName}
                </strong>
                <span className="text-[10px] text-stone-400 font-mono">
                  Current Preset: {zone.presetMode}
                </span>
              </div>

              <Badge variant="gold" size="xs">
                CRI {zone.colorRenderingIndexCRI}
              </Badge>
            </div>

            {/* Sliders */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white p-3 rounded-xl border border-[#E8DFC8]">
              {/* Kelvin Slider */}
              <div className="space-y-1">
                <div className="flex justify-between text-[11px]">
                  <span className="text-stone-500">Color Temp:</span>
                  <strong className="font-mono text-[#8C2D4A] font-bold">
                    {zone.colorTemperatureKelvin}K
                  </strong>
                </div>
                <input
                  type="range"
                  min="2200"
                  max="5600"
                  step="100"
                  value={zone.colorTemperatureKelvin}
                  onChange={(e) => updateZoneKelvin(zone.zoneId, Number(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
                <div className="flex justify-between text-[9px] text-stone-400">
                  <span>2200K (Candle)</span>
                  <span>5600K (Daylight)</span>
                </div>
              </div>

              {/* Lux Slider */}
              <div className="space-y-1">
                <div className="flex justify-between text-[11px]">
                  <span className="text-stone-500">Lux Intensity:</span>
                  <strong className="font-mono text-stone-900 font-bold">
                    {zone.luxIntensityPercent}%
                  </strong>
                </div>
                <input
                  type="range"
                  min="10"
                  max="100"
                  step="5"
                  value={zone.luxIntensityPercent}
                  onChange={(e) => updateZoneLux(zone.zoneId, Number(e.target.value))}
                  className="w-full accent-[#8C2D4A] cursor-pointer"
                />
                <div className="flex justify-between text-[9px] text-stone-400">
                  <span>10% (Dim)</span>
                  <span>100% (Maximum)</span>
                </div>
              </div>
            </div>

            {/* Quick Mode Presets */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              <button
                type="button"
                onClick={() => setPreset(zone.zoneId, 'True-Tone Daylight (CRI 98)', 5500, 95)}
                className="px-2 py-1 rounded-lg bg-white border border-[#E8DFC8] text-[10px] font-bold hover:bg-stone-50 cursor-pointer"
              >
                True Daylight (5500K)
              </button>
              <button
                type="button"
                onClick={() => setPreset(zone.zoneId, 'Warm Candlelight (2200K)', 2200, 25)}
                className="px-2 py-1 rounded-lg bg-white border border-[#E8DFC8] text-[10px] font-bold hover:bg-stone-50 cursor-pointer"
              >
                Candlelight (2200K)
              </button>
              <button
                type="button"
                onClick={() => setPreset(zone.zoneId, 'Circadian Sunset Dim', 3000, 50)}
                className="px-2 py-1 rounded-lg bg-white border border-[#E8DFC8] text-[10px] font-bold hover:bg-stone-50 cursor-pointer"
              >
                Sunset Dim (3000K)
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
