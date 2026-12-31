export type OlfactoryFamily =
  | 'Oriental Woody'
  | 'Floral Gourmand'
  | 'Citrus Aromatic'
  | 'Chypre Amber'
  | 'Aquatic Green';

export interface PerfumeNoteIngredient {
  id: string;
  name: string; // e.g. "Kannauj Damascena Rose Attar"
  tier: 'Top' | 'Heart' | 'Base';
  origin: string; // e.g. "Kannauj, Uttar Pradesh"
  scentProfile: string;
  recommendedPercentageMin: number;
  recommendedPercentageMax: number;
  volatilityHours: number; // e.g. Top = 1-2h, Heart = 4-6h, Base = 12-24h
  unitCostPerMlINR: number;
}

export interface BespokeFragranceDossier {
  id: string;
  dossierNumber: string; // e.g. "PARFUM-2026-004"
  clientName: string;
  fragranceName: string; // e.g. "Nocturne Royale"
  olfactoryFamily: OlfactoryFamily;
  topNotes: string[];
  heartNotes: string[];
  baseNotes: string[];
  concentrationType: 'Eau de Parfum (20% Oil)' | 'Extrait de Parfum (30% Oil)' | 'Hair Perfume Mist (8% Oil + Keratin)';
  bottleSizeMl: 50 | 100;
  engravedBottleMonogram: string;
  macerationDateDue: string;
  totalPriceINR: number;
  status: 'formulation_ready' | 'macerating' | 'bottled_and_gift_boxed';
}

export const PERFUMERY_INGREDIENTS: PerfumeNoteIngredient[] = [
  // Top Notes
  {
    id: 'top-bergamot',
    name: 'Calabrian Organic Bergamot',
    tier: 'Top',
    origin: 'Calabria, Italy',
    scentProfile: 'Effervescent citrus, sparkling zest, and subtle green sunlit nuances.',
    recommendedPercentageMin: 15,
    recommendedPercentageMax: 30,
    volatilityHours: 2,
    unitCostPerMlINR: 140,
  },
  {
    id: 'top-cardamom',
    name: 'Coorg Green Cardamom Pod Extract',
    tier: 'Top',
    origin: 'Coorg, Karnataka',
    scentProfile: 'Cool spicy, sweet aromatic eucalyptus, and botanical warmth.',
    recommendedPercentageMin: 10,
    recommendedPercentageMax: 20,
    volatilityHours: 3,
    unitCostPerMlINR: 190,
  },
  {
    id: 'top-neroli',
    name: 'Tunisian Orange Blossom Neroli',
    tier: 'Top',
    origin: 'Nabeul, Tunisia',
    scentProfile: 'Bright floral citrus with intoxicating honeyed overtone.',
    recommendedPercentageMin: 10,
    recommendedPercentageMax: 25,
    volatilityHours: 3,
    unitCostPerMlINR: 260,
  },

  // Heart Notes
  {
    id: 'heart-rose',
    name: 'Pure Kannauj Damascena Rose (Ruh Gulab)',
    tier: 'Heart',
    origin: 'Kannauj, Uttar Pradesh',
    scentProfile: 'Rich velvety petal honey, dewy crimson blossoms, timeless imperial opulence.',
    recommendedPercentageMin: 25,
    recommendedPercentageMax: 45,
    volatilityHours: 6,
    unitCostPerMlINR: 420,
  },
  {
    id: 'heart-jasmine',
    name: 'Madurai Night-Blooming Jasmine (Mogra Sambac)',
    tier: 'Heart',
    origin: 'Madurai, Tamil Nadu',
    scentProfile: 'Lush indolic white floral, nocturnal creamy sweetness.',
    recommendedPercentageMin: 20,
    recommendedPercentageMax: 40,
    volatilityHours: 6,
    unitCostPerMlINR: 380,
  },
  {
    id: 'heart-champaca',
    name: 'Golden Joy Champaca Absolute',
    tier: 'Heart',
    origin: 'Chikmagalur, Karnataka',
    scentProfile: 'Apricot nectar, rare tea leaves, and sultry exotic floral nectar.',
    recommendedPercentageMin: 15,
    recommendedPercentageMax: 35,
    volatilityHours: 7,
    unitCostPerMlINR: 490,
  },

  // Base Notes
  {
    id: 'base-sandalwood',
    name: 'Royal Mysore Aged Sandalwood (Santalum Album)',
    tier: 'Base',
    origin: 'Mysore, Karnataka',
    scentProfile: 'Buttery creamy wood, meditative warmth, sacred somatic grounding.',
    recommendedPercentageMin: 20,
    recommendedPercentageMax: 50,
    volatilityHours: 24,
    unitCostPerMlINR: 650,
  },
  {
    id: 'base-oud',
    name: 'Assamese Wild Agarwood Oud (Aquilaria Agallocha)',
    tier: 'Base',
    origin: 'Upper Assam, India',
    scentProfile: 'Smoky balsamic resin, deep leather, dark honeyed forest moss.',
    recommendedPercentageMin: 10,
    recommendedPercentageMax: 30,
    volatilityHours: 36,
    unitCostPerMlINR: 880,
  },
  {
    id: 'base-amber',
    name: 'Imperial Golden Ambergris & Labdanum',
    tier: 'Base',
    origin: 'Coastal Oman & Mediterranean',
    scentProfile: 'Warm oceanic salinity, golden fossil resin, velvety musk cushion.',
    recommendedPercentageMin: 15,
    recommendedPercentageMax: 35,
    volatilityHours: 24,
    unitCostPerMlINR: 520,
  },
];

export const SAMPLE_FRAGRANCE_DOSSIERS: BespokeFragranceDossier[] = [
  {
    id: 'parf-01',
    dossierNumber: 'PARFUM-2026-004',
    clientName: 'Ananya Reddy',
    fragranceName: 'Nocturne Royale',
    olfactoryFamily: 'Oriental Woody',
    topNotes: ['Coorg Green Cardamom Pod Extract', 'Calabrian Organic Bergamot'],
    heartNotes: ['Pure Kannauj Damascena Rose (Ruh Gulab)'],
    baseNotes: ['Royal Mysore Aged Sandalwood', 'Assamese Wild Agarwood Oud'],
    concentrationType: 'Extrait de Parfum (30% Oil)',
    bottleSizeMl: 100,
    engravedBottleMonogram: 'A.R.',
    macerationDateDue: '2026-09-24',
    totalPriceINR: 18500,
    status: 'macerating',
  },
];
