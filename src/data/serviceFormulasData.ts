export interface ServiceConsumableFormula {
  serviceId: string;
  serviceName: string;
  category: string;
  mixingRatio?: string;
  targetPhLevel?: string;
  requiredConsumables: {
    itemId: string;
    itemName: string;
    standardDosageGramsOrMl: number;
    unitOfMeasure: 'ml' | 'gm' | 'units' | 'capsules';
    estimatedCostINR: number;
    preparationInstructions: string;
  }[];
  temperatureRequirement?: string;
  equipmentSettings?: string;
  safetyPrecautions: string[];
}

export const SERVICE_FORMULAS_DATA: ServiceConsumableFormula[] = [
  {
    serviceId: 'srv-col-01',
    serviceName: 'French Balayage & Melted Caramel Highlights',
    category: 'Hair Colour',
    mixingRatio: "1:1.5 (40g Multi-Techniques Powder + 60ml 20 Vol Oxidant)",
    targetPhLevel: '9.5 - 10.0 (Pre-tone) / 6.8 (Post-Dialight)',
    requiredConsumables: [
      {
        itemId: 'inv-blond-studio-powder',
        itemName: "L'Oréal Blond Studio Multi-Techniques Clay Bleach",
        standardDosageGramsOrMl: 40,
        unitOfMeasure: 'gm',
        estimatedCostINR: 280,
        preparationInstructions: 'Whisk in non-metallic bowl until creamy clay consistency is achieved.',
      },
      {
        itemId: 'inv-ox-20vol',
        itemName: "L'Oréal Professionnel 20 Volume Oil Developer",
        standardDosageGramsOrMl: 60,
        unitOfMeasure: 'ml',
        estimatedCostINR: 120,
        preparationInstructions: 'Pour slowly into powder while stirring continuously to prevent air pockets.',
      },
      {
        itemId: 'inv-dialight-toner',
        itemName: "L'Oréal Dialight 9.13 Honey Caramel Acidic Gloss",
        standardDosageGramsOrMl: 50,
        unitOfMeasure: 'ml',
        estimatedCostINR: 350,
        preparationInstructions: 'Apply at shampoo basin on towel-dried lengths for 12 minutes to seal cuticle.',
      },
      {
        itemId: 'inv-ola-no1',
        itemName: 'Olaplex No. 1 Bond Multiplier Concentrate',
        standardDosageGramsOrMl: 7.5,
        unitOfMeasure: 'ml',
        estimatedCostINR: 420,
        preparationInstructions: 'Add directly to bleach mixture to protect disulfide structural bonds.',
      },
    ],
    temperatureRequirement: 'Ambient room temperature (22°C - 24°C). Do not apply external heat hood.',
    safetyPrecautions: [
      'Mandatory skin allergy patch test 48 hours prior to application.',
      'Wear nitrile protective gloves at all times.',
      'Avoid contact with broken scalp or active eczema.',
    ],
  },
  {
    serviceId: 'srv-spa-01',
    serviceName: 'Kérastase Chronologiste Caviar Luxury Hair Ritual',
    category: 'Hair Spa',
    mixingRatio: '1 spatula Caviar Pearls (10g) mixed into 30ml Crème Régénérante',
    targetPhLevel: '5.5 (Acidic Scalp Neutral)',
    requiredConsumables: [
      {
        itemId: 'inv-ker-caviar-pearls',
        itemName: 'Kérastase Chronologiste Mimetic Caviar Pearls',
        standardDosageGramsOrMl: 10,
        unitOfMeasure: 'gm',
        estimatedCostINR: 850,
        preparationInstructions: 'Crush caviar pearls with precision pestle immediately prior to application to release fresh marine squalane.',
      },
      {
        itemId: 'inv-ker-creme-masque',
        itemName: 'Kérastase Chronologiste Crème de Régénération',
        standardDosageGramsOrMl: 30,
        unitOfMeasure: 'ml',
        estimatedCostINR: 450,
        preparationInstructions: 'Whisk together with crushed caviar pearls to form an iridescent velvety emulsion.',
      },
      {
        itemId: 'inv-ker-parfum-oil',
        itemName: 'Kérastase Chronologiste Huile de Parfum Fragrance Finishing Oil',
        standardDosageGramsOrMl: 3,
        unitOfMeasure: 'ml',
        estimatedCostINR: 120,
        preparationInstructions: 'Warm 2 drops in palms and smooth through dry styled lengths.',
      },
    ],
    temperatureRequirement: 'Warm steam mist at 38°C for 15 minutes to facilitate cortical penetration.',
    safetyPrecautions: [
      'Ensure water temperature does not exceed 38°C during initial scalp pre-cleanse.',
      'Perform gentle acupressure; avoid vigorous fingernail scratching.',
    ],
  },
  {
    serviceId: 'srv-fac-01',
    serviceName: 'HydraFacial Platinum MD Medical Deep Cleanse',
    category: 'Facial Aesthetics',
    requiredConsumables: [
      {
        itemId: 'inv-hf-activ-4',
        itemName: 'HydraFacial Activ-4 Glucosamine & Lactic Acid Solution',
        standardDosageGramsOrMl: 30,
        unitOfMeasure: 'ml',
        estimatedCostINR: 420,
        preparationInstructions: 'Load into Vortex chamber 1 for simultaneous exfoliation and suction.',
      },
      {
        itemId: 'inv-hf-glysal-peel',
        itemName: 'HydraFacial GlySal 15% Glycolic + 1.5% Salicylic Acid Peel',
        standardDosageGramsOrMl: 15,
        unitOfMeasure: 'ml',
        estimatedCostINR: 550,
        preparationInstructions: 'Direct infusion through teal extraction tip on congested T-zone.',
      },
      {
        itemId: 'inv-hf-antiox',
        itemName: 'HydraFacial Antiox+ Hyaluronic & Green Tea Complex',
        standardDosageGramsOrMl: 30,
        unitOfMeasure: 'ml',
        estimatedCostINR: 480,
        preparationInstructions: 'Infuse using clear vortex hydration tip with low suction.',
      },
      {
        itemId: 'inv-hf-disposable-tips',
        itemName: 'Single-Use Sterile Patented HydroPeel Spiral Tips',
        standardDosageGramsOrMl: 3,
        unitOfMeasure: 'units',
        estimatedCostINR: 350,
        preparationInstructions: 'Unpack sterile tip in front of client. Discard immediately post-session.',
      },
    ],
    equipmentSettings: 'HydraFacial Elite MD Vacuum: Level 18 for T-Zone, Level 12 for Periorbital.',
    safetyPrecautions: [
      'Contraindicated in patients with active cystic acne flare or open lesions.',
      'Inquire about shellfish allergies before glucosamine infusion.',
      'Mandatory SPF 50 application post-treatment.',
    ],
  },
  {
    serviceId: 'srv-las-01',
    serviceName: 'Alma Soprano ICE Laser Hair Reduction (Underarms & Legs)',
    category: 'Laser Aesthetics',
    requiredConsumables: [
      {
        itemId: 'inv-las-gel',
        itemName: 'Optical Ultrasound Coupling Gel (Sterile)',
        standardDosageGramsOrMl: 120,
        unitOfMeasure: 'ml',
        estimatedCostINR: 65,
        preparationInstructions: 'Apply uniform 2mm cold layer over marked grid treatment area.',
      },
      {
        itemId: 'inv-las-razor',
        itemName: 'Single-Use Medical Surgical Prep Razor',
        standardDosageGramsOrMl: 1,
        unitOfMeasure: 'units',
        estimatedCostINR: 40,
        preparationInstructions: 'Shave treatment area flush with skin surface with hair grain.',
      },
      {
        itemId: 'inv-las-grid-pencil',
        itemName: 'Dermatological White Marking Grid Pencil',
        standardDosageGramsOrMl: 1,
        unitOfMeasure: 'units',
        estimatedCostINR: 25,
        preparationInstructions: 'Section treatment zone into 10cm x 10cm clinical grids.',
      },
    ],
    equipmentSettings: 'Alma Soprano ICE Diode 810nm: SHR Mode @ 10Hz, Fluence 10-12 J/cm2, Chiller -3°C.',
    safetyPrecautions: [
      'Both clinician and guest MUST wear OD7+ protective eyewear at all times.',
      'Avoid moles, tattoos, and permanent makeup by 2.5cm margin.',
      'Do not treat recently sun-tanned or sunburned skin.',
    ],
  },
  {
    serviceId: 'srv-mani-01',
    serviceName: 'Russian Dry Manicure & Gelish Polish',
    category: 'Nail Architecture',
    requiredConsumables: [
      {
        itemId: 'inv-nail-diamond-bits',
        itemName: 'Autoclaved Flame & Ball Diamond E-File Drill Bits',
        standardDosageGramsOrMl: 2,
        unitOfMeasure: 'units',
        estimatedCostINR: 50,
        preparationInstructions: 'Unpack from Class B autoclave sterilization pouch in client view.',
      },
      {
        itemId: 'inv-gel-base-coat',
        itemName: 'Gelish Structure Foundation Bonding Base',
        standardDosageGramsOrMl: 1.5,
        unitOfMeasure: 'ml',
        estimatedCostINR: 80,
        preparationInstructions: 'Cure under 36W LED lamp for 30 seconds.',
      },
      {
        itemId: 'inv-opi-prospa-oil',
        itemName: 'OPI ProSpa Exfoliating Cuticle Oil',
        standardDosageGramsOrMl: 2,
        unitOfMeasure: 'ml',
        estimatedCostINR: 45,
        preparationInstructions: 'Massage around proximal nail fold after final topcoat cleanse.',
      },
    ],
    equipmentSettings: 'Marathon 3 Champion E-File: 8,000 - 12,000 RPM forward and reverse rotation.',
    safetyPrecautions: [
      'Zero wet soaking; dry manicures only to preserve nail plate integrity.',
      'Maintain 45-degree angle with diamond ball bit to prevent nail matrix damage.',
    ],
  },
];
