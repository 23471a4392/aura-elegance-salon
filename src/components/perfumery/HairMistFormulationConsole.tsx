import React, { useState } from 'react';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { formatINR } from '../../utils/formatters';
import {
  Droplets,
  Sparkles,
  ShieldCheck,
  Sun,
  Heart,
  CheckCircle2,
  Share2
} from 'lucide-react';

export const HairMistFormulationConsole: React.FC = () => {
  const [scentBase, setScentBase] = useState('Kannauj Rose & Kashmir Amber (Signature)');
  const [keratinLevel, setKeratinLevel] = useState<number>(2.5); // 1% to 5%
  const [arganConcentration, setArganConcentration] = useState<number>(3.0); // 1% to 5%
  const [uvFilterActive, setUvFilterActive] = useState<boolean>(true);

  const calculatePrice = () => {
    let price = 4800;
    if (uvFilterActive) price += 600;
    if (keratinLevel > 3) price += 500;
    return price;
  };

  return (
    <div className="space-y-6 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs text-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#F3EDE2]">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-serif font-bold text-xl text-stone-900 flex items-center gap-2">
              <Droplets className="w-5 h-5 text-[#8C2D4A]" />
              Alcohol-Free Haute Hair Perfume & Cuticle Glaze
            </h3>
            <Badge variant="gold" size="xs">
              Water-Soluble Liposomes
            </Badge>
          </div>
          <p className="text-stone-500 mt-1">
            Zero-drying ethyl alcohol formulation. Infuses hair fibers with micro-droplet nutrition, gloss shine, and 12-hour olfactory trail.
          </p>
        </div>

        <div className="font-serif font-bold text-xl text-[#8C2D4A]">
          {formatINR(calculatePrice())}
        </div>
      </div>

      {/* Configuration Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Olfactory Scent Veil */}
        <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-3">
          <span className="font-serif font-bold text-sm text-stone-900 block">
            Signature Scent Veil
          </span>

          <div className="space-y-2">
            {[
              { id: 'rose_amber', name: 'Kannauj Rose & Kashmir Amber (Signature)', notes: 'Rose petals, warm labdanum, vanilla bean' },
              { id: 'mogra_sandal', name: 'Madurai Mogra & Mysore White Sandalwood', notes: 'Dewy jasmine, milky sandalwood, white tea' },
              { id: 'bergamot_vetiver', name: 'Calabrian Bergamot & Khus Vetiver', notes: 'Crisp green citrus, cool earthy vetiver roots' },
            ].map((scent) => (
              <button
                type="button"
                key={scent.id}
                onClick={() => setScentBase(scent.name)}
                className={`w-full p-3 rounded-xl border text-left transition-all cursor-pointer ${
                  scentBase === scent.name
                    ? 'bg-white border-[#8C2D4A] shadow-xs ring-1 ring-[#8C2D4A]'
                    : 'bg-white/60 border-[#E8DFC8] hover:bg-white'
                }`}
              >
                <strong className="text-xs text-stone-900 block">{scent.name}</strong>
                <span className="text-[10px] text-stone-500 block">{scent.notes}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Nutritional Nutri-Shield Active Complex */}
        <div className="p-4 rounded-xl bg-stone-900 text-white space-y-4 shadow-md">
          <span className="font-serif font-bold text-sm text-[#D4AF37] flex items-center gap-1.5">
            <Sparkles className="w-4 h-4" />
            Nutri-Shield Active Fiber Care Complex
          </span>

          {/* Keratin Slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-[11px]">
              <span className="text-stone-300">Hydrolyzed Wheat & Silk Keratin:</span>
              <strong className="font-mono text-[#D4AF37]">{keratinLevel}%</strong>
            </div>
            <input
              type="range"
              min="1.0"
              max="5.0"
              step="0.5"
              value={keratinLevel}
              onChange={(e) => setKeratinLevel(Number(e.target.value))}
              className="w-full accent-[#D4AF37] cursor-pointer"
            />
            <span className="text-[10px] text-stone-400 block">
              Repairs porous cuticles and prevents static humidity frizz.
            </span>
          </div>

          {/* Argan Oil Slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-[11px]">
              <span className="text-stone-300">Cold-Pressed Moroccan Argan Liposomes:</span>
              <strong className="font-mono text-[#D4AF37]">{arganConcentration}%</strong>
            </div>
            <input
              type="range"
              min="1.0"
              max="5.0"
              step="0.5"
              value={arganConcentration}
              onChange={(e) => setArganConcentration(Number(e.target.value))}
              className="w-full accent-[#D4AF37] cursor-pointer"
            />
            <span className="text-[10px] text-stone-400 block">
              Imparts non-greasy weightless mirror shine.
            </span>
          </div>

          {/* UV Photo-Protector Checkbox */}
          <div className="pt-2 border-t border-stone-800">
            <label className="flex items-center gap-2 cursor-pointer font-bold text-stone-200">
              <input
                type="checkbox"
                checked={uvFilterActive}
                onChange={(e) => setUvFilterActive(e.target.checked)}
                className="rounded text-[#8C2D4A] focus:ring-0 cursor-pointer"
              />
              <span className="text-[11px] flex items-center gap-1">
                <Sun className="w-3.5 h-3.5 text-amber-400" />
                Incorporate Broad-Spectrum UV-A/UV-B Anti-Color Fade Shield (+₹600)
              </span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};
