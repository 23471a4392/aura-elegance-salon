import React, { useState } from 'react';
import { CHAKRA_STONE_MAP, ChakraStonePoint } from '../../data/spaTherapyData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  Sparkles,
  Flame,
  Snowflake,
  ShieldCheck,
  CheckCircle2,
  HeartHandshake,
  Compass,
  Layers
} from 'lucide-react';

export const ThermalStoneChakraMapper: React.FC = () => {
  const [selectedChakra, setSelectedChakra] = useState<ChakraStonePoint>(CHAKRA_STONE_MAP[3]); // Heart Chakra default
  const [selectedOilPairing, setSelectedOilPairing] = useState('Pure Mysore Sandalwood & Wild Mogra Infusion');

  const essentialOilOptions = [
    { name: 'Pure Mysore Sandalwood & Wild Mogra Infusion', dosha: 'Pitta Pacifying', mood: 'Serene Tranquility' },
    { name: 'Kashmiri Lavender & Cedarwood Essential Elixir', dosha: 'Vata Grounding', mood: 'Deep Somatic Release' },
    { name: 'Holy Basil (Tulsi) & Black Pepper Warm Decoction', dosha: 'Kapha Invigorating', mood: 'Cellular Renewal' },
    { name: 'Somalian Frankincense & Rose Otto Sacred Mist', dosha: 'Tridoshic Harmony', mood: 'Spiritual Uplift' },
  ];

  return (
    <div className="space-y-6 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs text-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#F3EDE2]">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-serif font-bold text-xl text-stone-900 flex items-center gap-2">
              <Compass className="w-5 h-5 text-[#8C2D4A]" />
              Thermal Volcanic Stone & 7-Chakra Marma Architecture
            </h3>
            <Badge variant="gold" size="xs">
              Somatic Lithotherapy
            </Badge>
          </div>
          <p className="text-stone-500 mt-1">
            Thermodynamic placement of heated Hawaiian basalt stones and cryo Carrara marble over vital Marma points.
          </p>
        </div>

        <Badge variant="stone" size="xs">
          7 Energy Vortexes Mapped
        </Badge>
      </div>

      {/* Interactive 7-Chakra Vertical Spine Map */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chakra Buttons Column */}
        <div className="space-y-2 lg:col-span-1">
          <span className="text-[10px] text-stone-400 uppercase font-bold block">
            Select Energy Vortex & Stone Placement:
          </span>

          <div className="space-y-1.5">
            {CHAKRA_STONE_MAP.map((chk) => {
              const isSelected = selectedChakra.id === chk.id;
              const isHeated = chk.stoneType.includes('Heated');
              const isChilled = chk.stoneType.includes('Chilled');

              return (
                <button
                  type="button"
                  key={chk.id}
                  onClick={() => setSelectedChakra(chk)}
                  className={`w-full p-3 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between ${
                    isSelected
                      ? 'bg-[#FAF7F2] border-[#8C2D4A] shadow-xs'
                      : 'bg-white border-[#E8DFC8] hover:bg-stone-50'
                  }`}
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-1.5">
                      <strong className="text-stone-900 text-xs">
                        {chk.chakraName}
                      </strong>
                      <span className="text-[10px] text-stone-400 italic">
                        ({chk.sanskritName})
                      </span>
                    </div>
                    <span className="text-[10px] text-stone-500 block truncate">
                      {chk.anatomicalLocation}
                    </span>
                  </div>

                  <div className="flex items-center gap-1 font-mono text-[10px]">
                    {isHeated && <Flame className="w-3.5 h-3.5 text-amber-500" />}
                    {isChilled && <Snowflake className="w-3.5 h-3.5 text-blue-500" />}
                    <span className="font-bold text-stone-700">
                      {chk.temperatureRangeCelsius.split(' ')[0]}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Chakra Deep-Dive Details */}
        <div className="lg:col-span-2 space-y-4">
          <div className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-4">
            <div className="flex items-center justify-between border-b border-[#E8DFC8] pb-3">
              <div className="space-y-0.5">
                <span className="text-[10px] text-[#8C2D4A] uppercase font-bold tracking-wider">
                  Chakra Diagnostics
                </span>
                <h4 className="font-serif font-bold text-xl text-stone-900">
                  {selectedChakra.chakraName} ({selectedChakra.sanskritName})
                </h4>
              </div>

              <Badge variant="gold" size="sm">
                Element: {selectedChakra.element}
              </Badge>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-3 rounded-xl bg-white border border-[#E8DFC8] space-y-1">
                <span className="text-stone-400 text-[10px] uppercase font-bold block">
                  Prescribed Mineral / Stone
                </span>
                <strong className="text-stone-900 block text-xs">
                  {selectedChakra.stoneType}
                </strong>
                <span className="font-mono text-[11px] text-[#8C2D4A] font-bold block">
                  Temperature: {selectedChakra.temperatureRangeCelsius}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-white border border-[#E8DFC8] space-y-1">
                <span className="text-stone-400 text-[10px] uppercase font-bold block">
                  Adjacent Vital Marma Points
                </span>
                <strong className="text-stone-900 block text-xs">
                  {selectedChakra.marmaPointsAdjacent.join(', ')}
                </strong>
                <span className="text-[10px] text-stone-500 block">
                  Anatomy: {selectedChakra.anatomicalLocation}
                </span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-white border border-[#E8DFC8] space-y-1">
              <span className="text-stone-400 text-[10px] uppercase font-bold block">
                Therapeutic Lithotherapy Objectives
              </span>
              <p className="text-stone-700 text-xs leading-relaxed">
                {selectedChakra.therapeuticGoal}
              </p>
            </div>
          </div>

          {/* Essential Oil Pairing Matrix */}
          <div className="p-4 rounded-xl bg-stone-900 text-white space-y-3">
            <span className="font-serif font-bold text-sm text-[#D4AF37] flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" />
              Synergistic Organic Aromatherapy Infusion
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {essentialOilOptions.map((oil, idx) => (
                <button
                  type="button"
                  key={idx}
                  onClick={() => setSelectedOilPairing(oil.name)}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer space-y-1 ${
                    selectedOilPairing === oil.name
                      ? 'bg-stone-800 border-[#D4AF37] text-white shadow-xs'
                      : 'bg-stone-800/50 border-stone-700 text-stone-300 hover:border-stone-500'
                  }`}
                >
                  <strong className="text-xs block text-white">{oil.name}</strong>
                  <div className="flex justify-between text-[10px] text-stone-400">
                    <span className="text-[#D4AF37] font-semibold">{oil.dosha}</span>
                    <span>{oil.mood}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
