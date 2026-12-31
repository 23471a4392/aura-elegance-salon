import React, { useState, useMemo } from 'react';
import { HAIR_BASE_LEVELS, ColorFormulationRecipe } from '../../data/trichologyData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  Palette,
  Sparkles,
  Scissors,
  CheckCircle2,
  AlertCircle,
  FlaskConical,
  Clock,
  Save,
  Info,
  Scale
} from 'lucide-react';

export interface HairColorFormulationCalculatorProps {
  clientName?: string;
  onSaveRecipe?: (recipe: ColorFormulationRecipe) => void;
}

export const HairColorFormulationCalculator: React.FC<HairColorFormulationCalculatorProps> = ({
  clientName = 'Ananya Reddy',
  onSaveRecipe,
}) => {
  const [naturalLevel, setNaturalLevel] = useState<number>(3); // Level 3 Dark Brown
  const [targetLevel, setTargetLevel] = useState<number>(7); // Level 7 Medium Blonde
  const [targetReflect, setTargetReflect] = useState<string>('.34 Honey Amber / Gold Copper');
  const [grayPercentage, setGrayPercentage] = useState<number>(25);
  const [hairLengthDensity, setHairLengthDensity] = useState<'short' | 'medium' | 'long' | 'extra_long'>('medium');
  const [includeOlaplex, setIncludeOlaplex] = useState<boolean>(true);
  const [specialistName, setSpecialistName] = useState<string>('Kavita Nair (Creative Hair Director)');

  // Levels lift calculation
  const levelsOfLift = Math.max(0, targetLevel - naturalLevel);

  // Recommended Developer
  const recommendedDeveloper = useMemo(() => {
    if (levelsOfLift === 0) return '10 Vol (3%)';
    if (levelsOfLift <= 2) return '20 Vol (6%)';
    if (levelsOfLift === 3) return '30 Vol (9%)';
    return '40 Vol (12%)';
  }, [levelsOfLift]);

  // Base Grams required based on length
  const totalColorGrams = useMemo(() => {
    switch (hairLengthDensity) {
      case 'short':
        return 40;
      case 'medium':
        return 60;
      case 'long':
        return 90;
      case 'extra_long':
        return 120;
    }
  }, [hairLengthDensity]);

  // If gray > 30%, must mix natural base tone (.0) with fashion tone (.reflect)
  const formulationGrams = useMemo(() => {
    const naturalLevelData = HAIR_BASE_LEVELS.find((l) => l.level === naturalLevel);
    const targetLevelData = HAIR_BASE_LEVELS.find((l) => l.level === targetLevel);

    let naturalBaseGrams = 0;
    let fashionToneGrams = totalColorGrams;

    if (grayPercentage >= 50) {
      naturalBaseGrams = Math.round(totalColorGrams * 0.5);
      fashionToneGrams = totalColorGrams - naturalBaseGrams;
    } else if (grayPercentage >= 25) {
      naturalBaseGrams = Math.round(totalColorGrams * 0.3);
      fashionToneGrams = totalColorGrams - naturalBaseGrams;
    }

    const developerGrams = Math.round(totalColorGrams * 1.5); // 1 : 1.5 ratio
    const olaplexMl = includeOlaplex ? (totalColorGrams >= 60 ? 3.75 : 1.875) : 0;

    return {
      naturalLevelData,
      targetLevelData,
      naturalBaseGrams,
      fashionToneGrams,
      developerGrams,
      olaplexMl,
      totalMixWeightGrams: totalColorGrams + developerGrams,
    };
  }, [naturalLevel, targetLevel, grayPercentage, totalColorGrams, includeOlaplex]);

  const handleSaveFormulation = () => {
    const recipe: ColorFormulationRecipe = {
      id: `col-${Date.now()}`,
      clientName,
      serviceDate: new Date().toISOString().split('T')[0],
      naturalBaseLevel: naturalLevel,
      targetToneLevel: targetLevel,
      targetReflect,
      grayPercentage,
      scalpSensitivity: 'normal',
      developerVolume: recommendedDeveloper as any,
      components: [
        ...(formulationGrams.naturalBaseGrams > 0
          ? [
              {
                productBrand: "L'Oréal Professionnel Inoa Supreme",
                shadeCode: `${targetLevel}.0 Fundamental Natural`,
                grams: formulationGrams.naturalBaseGrams,
              },
            ]
          : []),
        {
          productBrand: "L'Oréal Professionnel Majirel Cool Inforced",
          shadeCode: `${targetLevel}${targetReflect.split(' ')[0]}`,
          grams: formulationGrams.fashionToneGrams,
        },
      ],
      developerGrams: formulationGrams.developerGrams,
      olaplexNo1Ml: formulationGrams.olaplexMl,
      mixingRatio: '1 : 1.5',
      developmentTimeMinutes: levelsOfLift >= 3 ? 45 : 35,
      specialistName,
      notes: `Targeting ${targetReflect} with ${formulationGrams.targetLevelData?.undertonePigment} neutralization.`,
    };

    onSaveRecipe?.(recipe);
    alert(`Custom hair color formulation logged for ${clientName}!`);
  };

  return (
    <div className="space-y-6 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs text-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#F3EDE2]">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-serif font-bold text-xl text-stone-900 flex items-center gap-2">
              <FlaskConical className="w-5 h-5 text-[#8C2D4A]" />
              Haute Hair Color Chemistry & Mixing Console
            </h3>
            <Badge variant="gold" size="xs">
              Backbar Laboratory
            </Badge>
          </div>
          <p className="text-stone-500 mt-1">
            Calculate precise dye weights, developer volumes, underlying pigment neutralization, and Olaplex bond ratios.
          </p>
        </div>

        <Button
          variant="gold"
          size="sm"
          leftIcon={<Save className="w-4 h-4" />}
          onClick={handleSaveFormulation}
        >
          Save to Client Color Dossier
        </Button>
      </div>

      {/* Input Configuration Grid */}
      <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {/* Natural Starting Level */}
        <div>
          <label className="block text-[11px] font-bold text-stone-700 mb-1">
            1. Natural Base Level (Starting Point)
          </label>
          <select
            value={naturalLevel}
            onChange={(e) => setNaturalLevel(Number(e.target.value))}
            className="w-full px-3 py-2 rounded-lg border border-[#E8DFC8] bg-white text-stone-800 text-xs font-bold focus:ring-1 focus:ring-[#8C2D4A]"
          >
            {HAIR_BASE_LEVELS.map((lvl) => (
              <option key={lvl.level} value={lvl.level}>
                {lvl.name}
              </option>
            ))}
          </select>
          <span className="text-[10px] text-stone-500 mt-1 block">
            Undertone: <strong>{formulationGrams.naturalLevelData?.undertonePigment}</strong>
          </span>
        </div>

        {/* Target Level */}
        <div>
          <label className="block text-[11px] font-bold text-stone-700 mb-1">
            2. Desired Target Level
          </label>
          <select
            value={targetLevel}
            onChange={(e) => setTargetLevel(Number(e.target.value))}
            className="w-full px-3 py-2 rounded-lg border border-[#E8DFC8] bg-white text-stone-800 text-xs font-bold focus:ring-1 focus:ring-[#8C2D4A]"
          >
            {HAIR_BASE_LEVELS.map((lvl) => (
              <option key={lvl.level} value={lvl.level}>
                {lvl.name}
              </option>
            ))}
          </select>
          <span className="text-[10px] text-[#8C2D4A] font-bold mt-1 block">
            Lift Required: {levelsOfLift} {levelsOfLift === 1 ? 'Level' : 'Levels'} of Lift
          </span>
        </div>

        {/* Target Reflect / Tone */}
        <div>
          <label className="block text-[11px] font-bold text-stone-700 mb-1">
            3. Desired Fashion Reflect / Hue
          </label>
          <select
            value={targetReflect}
            onChange={(e) => setTargetReflect(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-[#E8DFC8] bg-white text-stone-800 text-xs font-bold focus:ring-1 focus:ring-[#8C2D4A]"
          >
            <option value=".12 Ash Iridescent Cool">.12 Ash Iridescent Cool (Pearl Blonde)</option>
            <option value=".34 Honey Amber / Gold Copper">.34 Honey Amber / Gold Copper</option>
            <option value=".45 French Caramel Cognac">.45 French Caramel Cognac</option>
            <option value=".23 Champagne Warm Gold">.23 Champagne Warm Gold</option>
            <option value=".71 Smokey Cool Brunette">.71 Smokey Cool Brunette</option>
            <option value=".66 Pure Ruby Seduction">.66 Pure Ruby Seduction</option>
          </select>
          <span className="text-[10px] text-stone-500 mt-1 block">
            Neutralizer: <strong>{formulationGrams.targetLevelData?.recommendedNeutralizer}</strong>
          </span>
        </div>

        {/* Gray Hair Percentage */}
        <div>
          <div className="flex justify-between items-center mb-1">
            <label className="text-[11px] font-bold text-stone-700">
              4. Gray Hair Percentage
            </label>
            <span className="font-mono font-bold text-[#8C2D4A]">{grayPercentage}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            step="5"
            value={grayPercentage}
            onChange={(e) => setGrayPercentage(Number(e.target.value))}
            className="w-full accent-[#8C2D4A] cursor-pointer"
          />
          <span className="text-[10px] text-stone-500 mt-1 block">
            {grayPercentage >= 50
              ? 'Requires 50% Fundamental Base (.0)'
              : grayPercentage >= 25
              ? 'Requires 30% Fundamental Base (.0)'
              : 'Pure fashion tone application'}
          </span>
        </div>
      </div>

      {/* Hair Density & Additive Toggles */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-3 rounded-xl bg-stone-50 border border-[#E8DFC8]">
        <div className="flex items-center gap-2">
          <span className="font-bold text-stone-700">Hair Density / Length:</span>
          <div className="flex items-center gap-1 bg-white p-1 rounded-lg border border-[#E8DFC8]">
            {(['short', 'medium', 'long', 'extra_long'] as const).map((len) => (
              <button
                key={len}
                onClick={() => setHairLengthDensity(len)}
                className={`px-3 py-1 rounded text-xs capitalize transition-all cursor-pointer ${
                  hairLengthDensity === len
                    ? 'bg-[#8C2D4A] text-white font-bold'
                    : 'text-stone-600 hover:bg-stone-100'
                }`}
              >
                {len.replace('_', ' ')}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2 cursor-pointer font-bold text-stone-800">
            <input
              type="checkbox"
              checked={includeOlaplex}
              onChange={(e) => setIncludeOlaplex(e.target.checked)}
              className="rounded text-[#8C2D4A] focus:ring-0 cursor-pointer"
            />
            <span className="flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
              Incorporate Olaplex No. 1 Bond Multiplier
            </span>
          </label>
        </div>
      </div>

      {/* Digital Scale Mixing Recipe Card */}
      <div className="p-5 rounded-2xl bg-stone-900 text-white space-y-4 shadow-md">
        <div className="flex items-center justify-between border-b border-stone-800 pb-3">
          <div className="flex items-center gap-2">
            <Scale className="w-5 h-5 text-[#D4AF37]" />
            <span className="font-serif font-bold text-base text-[#D4AF37]">
              Laboratory Precision Weighing Card (Scale Tare: 0.0g)
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Badge variant="stone" size="xs">
              Mixing Ratio: 1 : 1.5
            </Badge>
            <Badge variant="gold" size="xs">
              Processing: {levelsOfLift >= 3 ? '45 mins' : '35 mins'}
            </Badge>
          </div>
        </div>

        {/* Step-by-Step Ingredient Weighing Breakdown */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {formulationGrams.naturalBaseGrams > 0 && (
            <div className="p-3 rounded-xl bg-stone-800/90 border border-stone-700 space-y-1">
              <span className="text-stone-400 text-[10px] uppercase font-bold block">
                1. Fundamental Base Shade
              </span>
              <strong className="text-white text-xs block truncate">
                Level {targetLevel}.0 Fundamental
              </strong>
              <div className="font-mono text-xl font-bold text-amber-400">
                {formulationGrams.naturalBaseGrams} grams
              </div>
              <span className="text-[10px] text-stone-400">Gray coverage anchor</span>
            </div>
          )}

          <div className="p-3 rounded-xl bg-stone-800/90 border border-stone-700 space-y-1">
            <span className="text-stone-400 text-[10px] uppercase font-bold block">
              {formulationGrams.naturalBaseGrams > 0 ? '2. Fashion Reflect Shade' : '1. Fashion Target Shade'}
            </span>
            <strong className="text-white text-xs block truncate">
              Shade {targetLevel}{targetReflect.split(' ')[0]}
            </strong>
            <div className="font-mono text-xl font-bold text-[#D4AF37]">
              {formulationGrams.fashionToneGrams} grams
            </div>
            <span className="text-[10px] text-stone-400">{targetReflect}</span>
          </div>

          <div className="p-3 rounded-xl bg-stone-800/90 border border-stone-700 space-y-1">
            <span className="text-stone-400 text-[10px] uppercase font-bold block">
              3. Cream Developer Strength
            </span>
            <strong className="text-white text-xs block truncate">
              {recommendedDeveloper}
            </strong>
            <div className="font-mono text-xl font-bold text-blue-400">
              {formulationGrams.developerGrams} grams
            </div>
            <span className="text-[10px] text-stone-400">Oxidizing activator</span>
          </div>

          <div className="p-3 rounded-xl bg-stone-800/90 border border-stone-700 space-y-1">
            <span className="text-stone-400 text-[10px] uppercase font-bold block">
              4. Bond Multiplier
            </span>
            <strong className="text-white text-xs block truncate">
              Olaplex No. 1 Bond
            </strong>
            <div className="font-mono text-xl font-bold text-emerald-400">
              {formulationGrams.olaplexMl > 0 ? `${formulationGrams.olaplexMl} ml` : '0 ml'}
            </div>
            <span className="text-[10px] text-stone-400">Disulfide bridge protection</span>
          </div>
        </div>

        {/* Total Weight Summary */}
        <div className="pt-3 border-t border-stone-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-stone-300 text-xs">
          <div>
            Total Backbar Chemical Bowl Weight:{' '}
            <strong className="font-mono text-white font-bold">
              {formulationGrams.totalMixWeightGrams} grams
            </strong>{' '}
            (Color: {totalColorGrams}g + Developer: {formulationGrams.developerGrams}g)
          </div>

          <div className="text-[11px] text-amber-300 font-medium">
            ⚠️ Safety Protocol: 48-Hour Patch Test record must be validated before application.
          </div>
        </div>
      </div>
    </div>
  );
};
