export interface SwarovskiCrystalSku {
  crystalId: string;
  skuCode: string; // e.g. "SWV-XIR-SS16"
  crystalName: string; // e.g. "Swarovski XIRIUS Rose 2088"
  cutType: 'XIRIUS 16-Facet Star Cut' | 'Baguette Flatback' | 'Navette Marquise Cut' | 'Teardrop Pear Gem';
  colorEffect: 'Aurora Borealis (AB Shimmer)' | 'Crystal Clear Diamond' | 'Golden Shadow' | 'Rose Gold Champagne';
  sizeMm: number; // e.g. 3.9mm (SS16)
  pricePerUnitINR: number;
  adhesionCureProtocol: 'Structural BIAB UV Hard Resin (60s LED)' | 'Titanium Claw Micro-Setting';
  stockOnHandUnits: number;
}

export interface BespokeNailCrystalDesign {
  designId: string;
  clientName: string;
  ringFingerSizeIndian: number; // e.g. 14
  nailShapeArchitecture: 'Almond Haute Apex' | 'Russian Square' | 'Ballerina Coffin' | 'Stiletto Couture';
  chosenCrystalBouquet: {
    crystalSku: string;
    placementZone: 'Cuticle Half-Moon' | 'Center Stress Apex' | 'Free-Edge French Gradient';
    count: number;
  }[];
  totalPriceINR: number;
  masterNailArchitectName: string;
  status: 'consultation_sketch' | 'resin_cured_active' | 'archived';
}

export const MASTER_SWAROVSKI_CRYSTALS: SwarovskiCrystalSku[] = [
  {
    crystalId: 'cryst-01',
    skuCode: 'SWV-XIR-SS16',
    crystalName: 'Swarovski XIRIUS Rose 2088 Aurora Borealis',
    cutType: 'XIRIUS 16-Facet Star Cut',
    colorEffect: 'Aurora Borealis (AB Shimmer)',
    sizeMm: 3.9,
    pricePerUnitINR: 180,
    adhesionCureProtocol: 'Structural BIAB UV Hard Resin (60s LED)',
    stockOnHandUnits: 850,
  },
  {
    crystalId: 'cryst-02',
    skuCode: 'SWV-NAV-04',
    crystalName: 'Swarovski Navette Marquise Gemstone',
    cutType: 'Navette Marquise Cut',
    colorEffect: 'Crystal Clear Diamond',
    sizeMm: 6.0,
    pricePerUnitINR: 350,
    adhesionCureProtocol: 'Titanium Claw Micro-Setting',
    stockOnHandUnits: 320,
  },
  {
    crystalId: 'cryst-03',
    skuCode: 'SWV-BAG-02',
    crystalName: 'Swarovski Baguette Emerald Cut',
    cutType: 'Baguette Flatback',
    colorEffect: 'Golden Shadow',
    sizeMm: 5.0,
    pricePerUnitINR: 280,
    adhesionCureProtocol: 'Structural BIAB UV Hard Resin (60s LED)',
    stockOnHandUnits: 410,
  },
];

export const SAMPLE_CRYSTAL_DESIGNS: BespokeNailCrystalDesign[] = [
  {
    designId: 'DSG-CRYS-2026-09',
    clientName: 'Ananya Reddy',
    ringFingerSizeIndian: 14,
    nailShapeArchitecture: 'Almond Haute Apex',
    chosenCrystalBouquet: [
      { crystalSku: 'SWV-XIR-SS16', placementZone: 'Cuticle Half-Moon', count: 10 },
      { crystalSku: 'SWV-NAV-04', placementZone: 'Center Stress Apex', count: 2 },
    ],
    totalPriceINR: 2500,
    masterNailArchitectName: 'Elena Rostova',
    status: 'resin_cured_active',
  },
];
