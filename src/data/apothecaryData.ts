export interface RawApothecaryBotanical {
  id: string;
  name: string;
  botanicalOrigin: string; // e.g. "Wild Coorg Forest", "Kashmiri Valley"
  activeProperties: string; // e.g. "Polyphenols, Oleic Acid, Vitamin E"
  targetBenefit: 'Deep Hydration' | 'Cortex Bond Repair' | 'Scalp Sebum Normalization' | 'Follicular Stimulation';
  freshRefrigeratedShelfLifeDays: number;
}

export interface CompoundedMasquePot {
  batchId: string; // e.g. "MSQ-BATCH-2026-104"
  clientName: string;
  baseEmulsion: string;
  activeBotanicals: string[];
  scalpPhMeasured: number; // e.g. 4.8
  compoundedBySpecialist: string;
  compoundedAt: string;
  shelfLifeExpiresAt: string;
}

export const RAW_APOTHECARY_BOTANICALS: RawApothecaryBotanical[] = [
  {
    id: 'bot-avocado',
    name: 'Freshly Whipped Hass Avocado Butter',
    botanicalOrigin: 'Kodagu Organic Orchards',
    activeProperties: 'Monounsaturated Fatty Acids, Phytosterols',
    targetBenefit: 'Deep Hydration',
    freshRefrigeratedShelfLifeDays: 3,
  },
  {
    id: 'bot-honey',
    name: 'Raw Unpasteurized Nilgiri Forest Honey',
    botanicalOrigin: 'Nilgiri Biosphere Reserve',
    activeProperties: 'Natural Humectant Enzymes, Inhibine',
    targetBenefit: 'Deep Hydration',
    freshRefrigeratedShelfLifeDays: 90,
  },
  {
    id: 'bot-moringa',
    name: 'Cold-Pressed Virgin Moringa Seed Oil',
    botanicalOrigin: 'Dharapuram Biodynamic Farm',
    activeProperties: 'Behenic Acid, Cytokinins, Zeatin',
    targetBenefit: 'Cortex Bond Repair',
    freshRefrigeratedShelfLifeDays: 60,
  },
  {
    id: 'bot-triphala',
    name: 'Fresh Triphala Decoction (Amalaki, Bibhitaki, Haritaki)',
    botanicalOrigin: 'Kerala Ayurvedic Forest Nursery',
    activeProperties: 'Ascorbic Acid, Gallic Acid, Chebulic Acid',
    targetBenefit: 'Scalp Sebum Normalization',
    freshRefrigeratedShelfLifeDays: 4,
  },
];

export const SAMPLE_COMPOUNDED_POTS: CompoundedMasquePot[] = [
  {
    batchId: 'MSQ-BATCH-2026-104',
    clientName: 'Ananya Reddy',
    baseEmulsion: 'Whipped Shea & Keratin Cream Base',
    activeBotanicals: ['Freshly Whipped Hass Avocado Butter', 'Cold-Pressed Virgin Moringa Seed Oil'],
    scalpPhMeasured: 4.8,
    compoundedBySpecialist: 'Kavita Nair',
    compoundedAt: '2026-09-03T10:30:00Z',
    shelfLifeExpiresAt: '2026-09-06T10:30:00Z',
  },
];
