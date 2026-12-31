export interface LinenCategoryInventory {
  id: string;
  itemDescription: string; // e.g. "Egyptian Cotton Salon Bath Sheets (Plum 600 GSM)"
  materialSpecification: string;
  cleanInCirculation: number;
  currentlyInWash: number;
  steamIroningFolded: number;
  raggedOrDiscarded: number;
  totalParStock: number;
  reorderTriggerThreshold: number;
  unitReplacementCostINR: number;
}

export interface BiologicalSporeIndicatorLog {
  id: string;
  cycleBatchId: string; // e.g. "AUT-2026-0811"
  autoclaveMachine: string; // "Euronda E10 Class B Vacuum Autoclave #1"
  sporeVialLotNumber: string; // "LOT-GEO-STEARO-9914"
  bacterialOrganism: string; // "Geobacillus stearothermophilus (ATCC 7953)"
  incubationStartTime: string;
  incubationEndTime: string;
  incubatorTemperatureCelsius: number; // 56°C
  chemicalIntegratorClass5Passed: boolean;
  biologicalCultureResult: 'Negative (Sterilization 100% Validated - Purple)' | 'Positive (Sterilization Failed - Yellow Culture Growth)';
  certifiedByOperatorName: string;
  managerSignOff: string;
}

export const MASTER_LINEN_INVENTORY: LinenCategoryInventory[] = [
  {
    id: 'lin-01',
    itemDescription: 'Egyptian Cotton Salon Bath Sheets (Plum 600 GSM)',
    materialSpecification: '100% Long-Staple Giza Cotton, Indanthrene Dye (Bleach Proof)',
    cleanInCirculation: 180,
    currentlyInWash: 85,
    steamIroningFolded: 45,
    raggedOrDiscarded: 6,
    totalParStock: 316,
    reorderTriggerThreshold: 80,
    unitReplacementCostINR: 1450,
  },
  {
    id: 'lin-02',
    itemDescription: 'Hair Styling Shoulder Capes & Cutting Aprons',
    materialSpecification: 'Anti-Static Polyurethane Coated Waterproof Microfiber',
    cleanInCirculation: 95,
    currentlyInWash: 40,
    steamIroningFolded: 25,
    raggedOrDiscarded: 2,
    totalParStock: 162,
    reorderTriggerThreshold: 50,
    unitReplacementCostINR: 850,
  },
  {
    id: 'lin-03',
    itemDescription: 'Facial Bed Fitted Sheets & Headrest Covers',
    materialSpecification: 'Organic Bamboo Viscose (Ultra-Hypoallergenic 400 TC)',
    cleanInCirculation: 60,
    currentlyInWash: 30,
    steamIroningFolded: 20,
    raggedOrDiscarded: 1,
    totalParStock: 111,
    reorderTriggerThreshold: 35,
    unitReplacementCostINR: 1800,
  },
  {
    id: 'lin-04',
    itemDescription: 'Bridal Suite Luxury Kimonos with Silk Trims',
    materialSpecification: 'Waffle Weave Pure Cotton with Mulberry Silk Lapel',
    cleanInCirculation: 24,
    currentlyInWash: 8,
    steamIroningFolded: 12,
    raggedOrDiscarded: 0,
    totalParStock: 44,
    reorderTriggerThreshold: 15,
    unitReplacementCostINR: 3200,
  },
];

export const SAMPLE_SPORE_LOGS: BiologicalSporeIndicatorLog[] = [
  {
    id: 'spore-01',
    cycleBatchId: 'AUT-2026-0902-B1',
    autoclaveMachine: 'Euronda E10 Class B Vacuum Autoclave #1',
    sporeVialLotNumber: 'LOT-GEO-STEARO-9914',
    bacterialOrganism: 'Geobacillus stearothermophilus (ATCC 7953)',
    incubationStartTime: '2026-09-02T18:00:00Z',
    incubationEndTime: '2026-09-03T18:00:00Z',
    incubatorTemperatureCelsius: 56.5,
    chemicalIntegratorClass5Passed: true,
    biologicalCultureResult: 'Negative (Sterilization 100% Validated - Purple)',
    certifiedByOperatorName: 'Ramesh Kumar (Hygiene Lead)',
    managerSignOff: 'Rajesh Kumar (Operations Director)',
  },
  {
    id: 'spore-02',
    cycleBatchId: 'AUT-2026-0901-B2',
    autoclaveMachine: 'Euronda E10 Class B Vacuum Autoclave #2 (Podology Suite)',
    sporeVialLotNumber: 'LOT-GEO-STEARO-9914',
    bacterialOrganism: 'Geobacillus stearothermophilus (ATCC 7953)',
    incubationStartTime: '2026-09-01T18:00:00Z',
    incubationEndTime: '2026-09-02T18:00:00Z',
    incubatorTemperatureCelsius: 56.2,
    chemicalIntegratorClass5Passed: true,
    biologicalCultureResult: 'Negative (Sterilization 100% Validated - Purple)',
    certifiedByOperatorName: 'Ramesh Kumar (Hygiene Lead)',
    managerSignOff: 'Rajesh Kumar (Operations Director)',
  },
];
