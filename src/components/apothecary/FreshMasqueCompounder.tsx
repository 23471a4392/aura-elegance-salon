import React, { useState } from 'react';
import {
  RAW_APOTHECARY_BOTANICALS,
  RawApothecaryBotanical,
  CompoundedMasquePot,
  SAMPLE_COMPOUNDED_POTS
} from '../../data/apothecaryData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  FlaskConical,
  Leaf,
  Droplets,
  Sparkles,
  CheckCircle2,
  Clock,
  QrCode,
  Tag
} from 'lucide-react';

export const FreshMasqueCompounder: React.FC = () => {
  const [selectedBotanicals, setSelectedBotanicals] = useState<string[]>([
    'Freshly Whipped Hass Avocado Butter',
    'Cold-Pressed Virgin Moringa Seed Oil',
  ]);
  const [baseCream, setBaseCream] = useState('Whipped Shea & Hydrolyzed Silk Base');
  const [clientName, setClientName] = useState('Ananya Reddy');
  const [phValue, setPhValue] = useState<number>(4.8);
  const [pots, setPots] = useState<CompoundedMasquePot[]>(SAMPLE_COMPOUNDED_POTS);

  const toggleBotanical = (name: string) => {
    if (selectedBotanicals.includes(name)) {
      setSelectedBotanicals(selectedBotanicals.filter((b) => b !== name));
    } else {
      if (selectedBotanicals.length < 3) {
        setSelectedBotanicals([...selectedBotanicals, name]);
      }
    }
  };

  const handleCreatePot = () => {
    const newPot: CompoundedMasquePot = {
      batchId: `MSQ-BATCH-2026-10${pots.length + 5}`,
      clientName,
      baseEmulsion: baseCream,
      activeBotanicals: selectedBotanicals,
      scalpPhMeasured: phValue,
      compoundedBySpecialist: 'Kavita Nair (Master Stylist)',
      compoundedAt: new Date().toISOString(),
      shelfLifeExpiresAt: new Date(Date.now() + 72 * 3600 * 1000).toISOString(),
    };

    setPots([newPot, ...pots]);
    alert(`Fresh Hair Masque Batch #${newPot.batchId} compounded chairside for ${clientName}!`);
  };

  return (
    <div className="space-y-6 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs text-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#F3EDE2]">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-serif font-bold text-xl text-stone-900 flex items-center gap-2">
              <FlaskConical className="w-5 h-5 text-[#8C2D4A]" />
              Chairside Bio-Active Organic Hair Masque Compounding Lab
            </h3>
            <Badge variant="gold" size="xs">
              Zero Chemical Preservatives
            </Badge>
          </div>
          <p className="text-stone-500 mt-1">
            Raw cold-pressed botanical infusions compounded freshly in front of the patron with calibrated 4.8 pH acid mantle sealing.
          </p>
        </div>

        {/* pH Meter Tile */}
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-stone-900 text-white space-y-0.5 text-center">
            <span className="text-[9px] uppercase font-bold text-stone-400 block">Acid Mantle pH</span>
            <strong className="font-mono text-base font-bold text-emerald-400">{phValue} pH</strong>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Ingredient Selection */}
        <div className="space-y-4">
          <div className="space-y-1">
            <label className="block font-bold text-stone-700 text-xs">
              Select Raw Cold-Pressed Botanicals (Max 3):
            </label>
            <div className="space-y-2">
              {RAW_APOTHECARY_BOTANICALS.map((bot) => {
                const isChecked = selectedBotanicals.includes(bot.name);

                return (
                  <div
                    key={bot.id}
                    onClick={() => toggleBotanical(bot.name)}
                    className={`p-3 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                      isChecked
                        ? 'bg-[#FAF7F2] border-[#8C2D4A] ring-1 ring-[#8C2D4A]'
                        : 'bg-white border-[#E8DFC8] hover:bg-stone-50'
                    }`}
                  >
                    <div className="space-y-0.5">
                      <strong className="text-stone-900 block text-xs">{bot.name}</strong>
                      <span className="text-[10px] text-stone-500 block">
                        Origin: {bot.botanicalOrigin} • {bot.activeProperties}
                      </span>
                    </div>

                    <Badge variant={isChecked ? 'purple' : 'stone'} size="xs">
                      {bot.targetBenefit}
                    </Badge>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Base & Patron Input */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold text-stone-700 mb-1">
                Base Emulsion Matrix
              </label>
              <select
                value={baseCream}
                onChange={(e) => setBaseCream(e.target.value)}
                className="w-full px-3 py-1.5 rounded-lg border border-[#E8DFC8] bg-white text-xs font-medium"
              >
                <option value="Whipped Shea & Hydrolyzed Silk Base">Whipped Shea & Hydrolyzed Silk Base</option>
                <option value="Purified Aloe Gel & Marine Algae Base">Purified Aloe Gel & Marine Algae Base</option>
                <option value="Cold-Pressed Coconut Milk & Keratin Paste">Cold-Pressed Coconut Milk & Keratin Paste</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-stone-700 mb-1">
                Patron Name
              </label>
              <input
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                className="w-full px-3 py-1.5 rounded-lg border border-[#E8DFC8] bg-white text-xs font-serif font-bold"
              />
            </div>
          </div>

          <Button
            variant="primary"
            size="md"
            className="w-full font-bold"
            leftIcon={<FlaskConical className="w-4 h-4" />}
            onClick={handleCreatePot}
          >
            Freshly Compound & Pot Masque
          </Button>
        </div>

        {/* Compounded Batches & Freshness Labels */}
        <div className="space-y-4">
          <span className="font-serif font-bold text-sm text-stone-900 block">
            Recent Fresh Compounded Masque Jars (Refrigerated 4°C)
          </span>

          <div className="space-y-3">
            {pots.map((pot) => (
              <div
                key={pot.batchId}
                className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-2 shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-xs text-[#8C2D4A]">
                    {pot.batchId}
                  </span>
                  <Badge variant="gold" size="xs">
                    pH {pot.scalpPhMeasured}
                  </Badge>
                </div>

                <strong className="font-serif text-sm text-stone-900 block font-bold">
                  {pot.clientName}
                </strong>
                <p className="text-[11px] text-stone-600">
                  Base: <strong>{pot.baseEmulsion}</strong>
                </p>

                <div className="flex flex-wrap gap-1 pt-1">
                  {pot.activeBotanicals.map((b, idx) => (
                    <span key={idx} className="text-[9px] px-2 py-0.5 rounded bg-white border border-[#E8DFC8] text-stone-700 font-medium">
                      {b}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[#E8DFC8]/60 text-[10px] text-stone-500">
                  <span>Specialist: {pot.compoundedBySpecialist}</span>
                  <span className="font-mono text-emerald-700 font-bold">
                    Expires: {new Date(pot.shelfLifeExpiresAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
