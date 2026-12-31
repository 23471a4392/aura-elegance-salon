export interface HygieneProtocolDefinition {
  id: string;
  code: string;
  title: string;
  zone: 'Styling Floor' | 'Laser & Dermal Suite' | 'Hair Wash Spa' | 'Nail Lounge' | 'VIP Bridal Sanctuary' | 'Restroom';
  frequency: 'Between Each Guest' | 'Hourly' | 'Twice Daily' | 'Daily Closing' | 'Weekly Autoclave Batch';
  estimatedDurationMinutes: number;
  mandatoryChecklistItems: string[];
  chemicalsUsed: string[];
  ppeRequired: string[];
  safetyStandardReference: string;
}

export const HYGIENE_PROTOCOLS_DATA: HygieneProtocolDefinition[] = [
  {
    id: 'prot-01',
    code: 'SOP-HYG-01',
    title: 'Post-Treatment Styling Chair & Mirror Sterilization',
    zone: 'Styling Floor',
    frequency: 'Between Each Guest',
    estimatedDurationMinutes: 8,
    mandatoryChecklistItems: [
      'Sweep away all sheared hair immediately into enclosed hair bin.',
      'Spray Takara Belmont leather styling chair with hospital-grade surface disinfectant.',
      'Wipe down stylist tool tray, cord holders, and mirror ledge.',
      'Place freshly laundered and sealed styling cape on chair headrest.',
      'Mist organic citrus air refresher in station vicinity.',
    ],
    chemicalsUsed: ['Virex II 256 Quaternary Disinfectant', 'Microfiber lint-free cloth'],
    ppeRequired: ['Nitrile Disposable Gloves'],
    safetyStandardReference: 'ISO 9001 / OSHA Salon Hygiene Standard',
  },
  {
    id: 'prot-02',
    code: 'SOP-HYG-02',
    title: 'Medical Grade Autoclave Tool Sterilization Batch',
    zone: 'Laser & Dermal Suite',
    frequency: 'Weekly Autoclave Batch',
    estimatedDurationMinutes: 45,
    mandatoryChecklistItems: [
      'Ultrasonically clean stainless steel shears, cuticle nippers, and comedone extractors with enzymatic detergent for 10 mins.',
      'Rinse thoroughly with demineralized water and dry completely.',
      'Package tools into self-sealing sterilization pouches with chemical steam indicator strips.',
      'Load into Euronda Class B Vacuum Autoclave Chamber @ 134°C for 18 minutes cycle.',
      'Inspect chemical indicator color change from blue to dark black.',
      'Date-stamp sterile pouches and store in UV sterilization cabinet.',
    ],
    chemicalsUsed: ['Enzymatic Ultrasonic Detergent', 'Demineralized Pure Water'],
    ppeRequired: ['Thermal Heat Gloves', 'Protective Goggles', 'Nitrile Gloves'],
    safetyStandardReference: 'NABH Hospital Central Sterile Services Standard (CSSD)',
  },
  {
    id: 'prot-03',
    code: 'SOP-HYG-03',
    title: 'Hair Wash Basin & Scalp Spa Sanitation Protocol',
    zone: 'Hair Wash Spa',
    frequency: 'Between Each Guest',
    estimatedDurationMinutes: 10,
    mandatoryChecklistItems: [
      'Clear hair trap catch basin and discard organic matter.',
      'Disinfect ceramic basin bowl with anti-fungal bactericidal foam.',
      'Sanitize neck rest cushion with alcohol disinfectant wipes.',
      'Run hot water through hand shower for 30 seconds to flush plumbing lines.',
      'Wipe dry with disposable paper towel and stage fresh plush Turkish towel.',
    ],
    chemicalsUsed: ['Barbicide Spray Solution', 'Bactericidal Basin Foam'],
    ppeRequired: ['Waterproof Nitrile Gloves'],
    safetyStandardReference: 'State Board Cosmetology Hygiene Code',
  },
  {
    id: 'prot-04',
    code: 'SOP-HYG-04',
    title: 'Medical Laser Handpiece Optical Coupling Cleanse',
    zone: 'Laser & Dermal Suite',
    frequency: 'Between Each Guest',
    estimatedDurationMinutes: 12,
    mandatoryChecklistItems: [
      'Wipe residual ultrasound coupling gel from Alma Soprano ICE sapphire crystal tip using lint-free optic wipes.',
      'Clean sapphire tip with 70% Isopropyl Alcohol optical solution.',
      'Inspect protective chiller sleeve and replace disposable tip hygiene shroud.',
      'Sanitize treatment bed and drape fresh medical-grade disposable bed sheet.',
      'Sanitize clinician protective eyewear and patient safety goggles with UV box.',
    ],
    chemicalsUsed: ['70% Medical Isopropyl Alcohol', 'Optic Crystal Lens Solution'],
    ppeRequired: ['Sterile Powder-Free Nitrile Gloves'],
    safetyStandardReference: 'Alma Lasers Medical Device Protocol 2026',
  },
  {
    id: 'prot-05',
    code: 'SOP-HYG-05',
    title: 'Luxury Restroom & Powder Chamber Turnaround',
    zone: 'Restroom',
    frequency: 'Hourly',
    estimatedDurationMinutes: 15,
    mandatoryChecklistItems: [
      'Clean and disinfect vanity counter, gold-plated taps, and washbasins.',
      'Mop Italian marble floors with lavender germicidal cleaner.',
      'Replenish Forest Essentials hand wash and hydrating lotion bottles.',
      'Replenish rolled hand towels in wicker basket and empty towel hamper.',
      'Check essential oil ultrasonic diffuser water and aroma levels.',
    ],
    chemicalsUsed: ['Neutral Floor Cleaner', 'Glass & Mirror Sparkle Liquid', 'Forest Essentials Oils'],
    ppeRequired: ['Heavy Duty Utility Gloves'],
    safetyStandardReference: 'Luxury Hotel & Spa Cleanliness Benchmark',
  },
];
