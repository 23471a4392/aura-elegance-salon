export interface HairBaseLevel {
  level: number; // 1 to 10
  name: string; // e.g. "Level 1: Black", "Level 5: Light Brown", "Level 10: Platinum Blonde"
  undertonePigment: string; // e.g. "Dark Red / Brown", "Red-Orange", "Pale Yellow"
  recommendedNeutralizer: string; // e.g. "Ash / Blue", "Green / Matte", "Violet"
}

export interface ColorFormulationRecipe {
  id: string;
  clientName: string;
  serviceDate: string;
  naturalBaseLevel: number;
  targetToneLevel: number;
  targetReflect: string; // e.g. ".34 Golden Copper", ".12 Ash Iridescent"
  grayPercentage: number; // 0 to 100%
  scalpSensitivity: 'normal' | 'sensitive' | 'reactive';
  developerVolume: '10 Vol (3%)' | '20 Vol (6%)' | '30 Vol (9%)' | '40 Vol (12%)';
  components: {
    productBrand: string;
    shadeCode: string; // e.g. "Majirel 7.1", "Dialight 9.02"
    grams: number;
  }[];
  developerGrams: number;
  olaplexNo1Ml: number;
  mixingRatio: string; // e.g. "1 : 1.5", "1 : 2"
  developmentTimeMinutes: number;
  specialistName: string;
  notes: string;
}

export interface FusioDoseCombination {
  id: string;
  concentre: {
    code: 'concentre_pixelist' | 'concentre_oleo' | 'concentre_vitaciment' | 'concentre_densifique';
    name: string;
    primaryConcern: string;
    color: string;
  };
  booster: {
    code: 'booster_brilliance' | 'booster_nutrition' | 'booster_reconstruction' | 'booster_cicafibre' | 'booster_discipline';
    name: string;
    secondaryConcern: string;
    color: string;
  };
  suitableHairType: string;
  infusionTechnique: string;
  recommendedFrequencyWeeks: number;
  priceINR: number;
}

export const HAIR_BASE_LEVELS: HairBaseLevel[] = [
  { level: 1, name: 'Level 1: Jet Black', undertonePigment: 'Dense Black / Dark Red', recommendedNeutralizer: 'Blue / Ash' },
  { level: 2, name: 'Level 2: Darkest Brown', undertonePigment: 'Dark Red / Brown', recommendedNeutralizer: 'Blue-Green' },
  { level: 3, name: 'Level 3: Dark Brown', undertonePigment: 'Red-Brown', recommendedNeutralizer: 'Green / Matte' },
  { level: 4, name: 'Level 4: Medium Brown', undertonePigment: 'Red', recommendedNeutralizer: 'Green' },
  { level: 5, name: 'Level 5: Light Brown', undertonePigment: 'Red-Orange', recommendedNeutralizer: 'Blue-Green' },
  { level: 6, name: 'Level 6: Dark Blonde', undertonePigment: 'Orange', recommendedNeutralizer: 'Blue' },
  { level: 7, name: 'Level 7: Medium Blonde', undertonePigment: 'Yellow-Orange (Gold)', recommendedNeutralizer: 'Blue-Violet' },
  { level: 8, name: 'Level 8: Light Blonde', undertonePigment: 'Yellow', recommendedNeutralizer: 'Violet' },
  { level: 9, name: 'Level 9: Very Light Blonde', undertonePigment: 'Pale Yellow', recommendedNeutralizer: 'Soft Pearl / Violet' },
  { level: 10, name: 'Level 10: Lightest Platinum Blonde', undertonePigment: 'Extra Pale Yellow / White', recommendedNeutralizer: 'Silver / Lilac' },
];

export const FUSIO_DOSE_CATALOG: FusioDoseCombination[] = [
  {
    id: 'fusio-01',
    concentre: {
      code: 'concentre_vitaciment',
      name: 'Concentré Vita-Ciment (Ceramide Complex)',
      primaryConcern: 'Severely Damaged & Chemically Weakened Hair Fiber',
      color: '#10B981', // Emerald
    },
    booster: {
      code: 'booster_nutrition',
      name: 'Booster Nutrition (Irisome 4600PPM)',
      secondaryConcern: 'Chronic Cuticle Porosity & Dry Ends',
      color: '#F59E0B', // Amber
    },
    suitableHairType: 'Color-treated, bleach-weakened or heat-damaged sensitized hair',
    infusionTechnique: 'Vortex spray application followed by Takara Belmont nano-mist warm steam for 10 minutes.',
    recommendedFrequencyWeeks: 3,
    priceINR: 4200,
  },
  {
    id: 'fusio-02',
    concentre: {
      code: 'concentre_pixelist',
      name: 'Concentré Pixelist (Polyphenol Infusion)',
      primaryConcern: 'Fading Color Vibrancy & Lack of Gloss',
      color: '#EC4899', // Pink
    },
    booster: {
      code: 'booster_brilliance',
      name: 'Booster Brilliance (Gluconate Micronutrients)',
      secondaryConcern: 'Photochemical UV Oxidation & Dullness',
      color: '#8C2D4A', // Plum
    },
    suitableHairType: 'Freshly balayaged, glossed, or highlighted hair needing radiance lock',
    infusionTechnique: 'Backbar basin massage focusing on mid-lengths and ends with cold water seal rinse.',
    recommendedFrequencyWeeks: 4,
    priceINR: 4500,
  },
  {
    id: 'fusio-03',
    concentre: {
      code: 'concentre_oleo',
      name: 'Concentré Oléo-Fusion (Jojoba & Avocado Oil)',
      primaryConcern: 'Intense Dryness, Static Frizz & Rough Cuticle',
      color: '#D97706', // Gold/Bronze
    },
    booster: {
      code: 'booster_discipline',
      name: 'Booster Discipline (Morpho-Keratine Anti-Humectant)',
      secondaryConcern: 'Monsoon Humidity Puffiness & Unruly Texture',
      color: '#6366F1', // Indigo
    },
    suitableHairType: 'Thick, coarse, wavy or rebellious South Asian hair textures',
    infusionTechnique: 'Finger-combing sections followed by wide-tooth amber comb detangling.',
    recommendedFrequencyWeeks: 2,
    priceINR: 4800,
  },
];
