export interface ChemicalMsdsRecord {
  sheetId: string;
  casNumber: string; // e.g. "7722-84-1"
  commercialProductName: string; // e.g. "L'Oréal Blond Studio 9-Level Bleach Powder"
  chemicalComponents: string; // e.g. "Potassium Persulfate, Ammonium Persulfate"
  ghsHazardPictograms: ('Corrosive' | 'Oxidizing' | 'Toxic' | 'Health Hazard' | 'Flammable')[];
  nfpaRating: {
    health: number; // 0-4
    flammability: number; // 0-4
    instability: number; // 0-4
    specialHazard?: string; // "OX" for oxidizer
  };
  ppeMandatory: string[]; // e.g. "Nitrile Gloves, Eye Goggles, Fume Extractor"
  emergencyFirstAidEyes: string;
  spillNeutralizationProcedure: string;
}

export interface BioHazardWasteBatch {
  manifestId: string; // e.g. "HAZ-KSPCB-2026-441"
  disposalCategory: 'Yellow Bag (Cytotoxic / Clinical Gauze)' | 'Red Bag (Contaminated Autoclave Wraps)' | 'Blue Box (Puncture-Proof Sharps)' | 'Green (Organic Salon Waste)';
  weightKg: number;
  authorizedContractor: string; // e.g. "Maridi Bio Industries Pvt Ltd (KSPCB Authorized)"
  dispatchedTimestamp: string;
  barcodedSealTag: string;
  manifestChainOfCustodyHash: string;
}

export const MASTER_MSDS_RECORDS: ChemicalMsdsRecord[] = [
  {
    sheetId: 'msds-bleach',
    casNumber: '7727-21-1',
    commercialProductName: 'L\'Oréal Blond Studio 9 Oil Developer & Bleach Powder',
    chemicalComponents: 'Potassium Persulfate, Sodium Persulfate, Hydrogen Peroxide 30 Vol (9%)',
    ghsHazardPictograms: ['Oxidizing', 'Corrosive', 'Health Hazard'],
    nfpaRating: {
      health: 2,
      flammability: 0,
      instability: 2,
      specialHazard: 'OX',
    },
    ppeMandatory: ['Chemical-Resistant Nitrile Gloves (0.4mm)', 'Splash Goggles', 'Direct Exhaust Fume Hood'],
    emergencyFirstAidEyes: 'Flush continuously with lukewarm saline eye-wash solution for a minimum of 15 minutes. Seek immediate ophthalmology evaluation.',
    spillNeutralizationProcedure: 'Do not use flammable sawdust. Douse with damp sodium carbonate slurry, sweep into polyethylene drums with non-sparking scoop.',
  },
  {
    sheetId: 'msds-peel-tca',
    casNumber: '76-03-9',
    commercialProductName: 'Medical Grade Trichloroacetic Acid (TCA) 20% Dermal Peel',
    chemicalComponents: 'Trichloroacetic Acid (C2HCl3O2), Purified Water, Alcohol Denat',
    ghsHazardPictograms: ['Corrosive', 'Health Hazard'],
    nfpaRating: {
      health: 3,
      flammability: 1,
      instability: 1,
    },
    ppeMandatory: ['Medical Examination Gloves', 'Clinical Face Shield', 'Neutralizing Post-Peel Spray ready'],
    emergencyFirstAidEyes: 'Immediately rinse eyes with eyewash station for 20 minutes while holding eyelids apart. Call emergency medical hotline.',
    spillNeutralizationProcedure: 'Neutralize with 10% Sodium Bicarbonate solution until bubbling completely ceases, wipe with sterile absorbent pads.',
  },
];

export const MASTER_BIOHAZARD_BATCHES: BioHazardWasteBatch[] = [
  {
    manifestId: 'HAZ-KSPCB-2026-441',
    disposalCategory: 'Blue Box (Puncture-Proof Sharps)',
    weightKg: 2.8,
    authorizedContractor: 'Maridi Bio Industries Pvt Ltd (KSPCB Authorized)',
    dispatchedTimestamp: '2026-09-02T14:30:00Z',
    barcodedSealTag: 'BAR-SHARP-8841',
    manifestChainOfCustodyHash: '7b91c28ef0a41d99e521034f8a8461a293847561',
  },
  {
    manifestId: 'HAZ-KSPCB-2026-442',
    disposalCategory: 'Yellow Bag (Cytotoxic / Clinical Gauze)',
    weightKg: 14.2,
    authorizedContractor: 'Maridi Bio Industries Pvt Ltd (KSPCB Authorized)',
    dispatchedTimestamp: '2026-09-02T14:35:00Z',
    barcodedSealTag: 'BAR-YELLOW-9902',
    manifestChainOfCustodyHash: '3d84a159f8120c946e3381a4b928741029485721',
  },
];
