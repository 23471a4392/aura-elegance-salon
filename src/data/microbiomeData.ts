export interface ScalpMicrobiomeProfile {
  sampleId: string;
  clientName: string;
  testedAtDate: string;
  malasseziaRestrictaFungalPercent: number; // e.g. 18% (Target < 25%)
  cutibacteriumAcnesBacterialPercent: number; // e.g. 52% (Target 45-60%)
  staphylococcusEpidermidisPercent: number; // e.g. 24% (Target 20-35%)
  scalpSebumLipidPpm: number; // e.g. 120 PPM
  dysbiosisIndexStatus: 'Equilibrium Homoeostasis' | 'Mild Malassezia Overgrowth' | 'Severe Seborrheic Dysbiosis';
}

export interface FollicularPhototrichogramScan {
  scanId: string;
  folliclesPerSqCm: number; // e.g. 195 (Normal 180-220)
  anagenGrowthPhasePercent: number; // e.g. 86% (Normal > 85%)
  telogenSheddingPhasePercent: number; // e.g. 13% (Normal < 15%)
  dystrophicBulbPercent: number; // e.g. 1%
  terminalToVellusRatio: string; // e.g. "8.2:1" (Target > 7:1)
  averageShaftDiameterMicrons: number; // e.g. 74 µm (Healthy > 65 µm)
  diagnosingTrichologist: string;
}

export const SAMPLE_MICROBIOME_PROFILES: ScalpMicrobiomeProfile[] = [
  {
    sampleId: 'MCB-2026-041',
    clientName: 'Ananya Reddy',
    testedAtDate: '2026-09-02',
    malasseziaRestrictaFungalPercent: 18,
    cutibacteriumAcnesBacterialPercent: 54,
    staphylococcusEpidermidisPercent: 26,
    scalpSebumLipidPpm: 110,
    dysbiosisIndexStatus: 'Equilibrium Homoeostasis',
  },
  {
    sampleId: 'MCB-2026-042',
    clientName: 'Vikramaditya Oberoi',
    testedAtDate: '2026-08-28',
    malasseziaRestrictaFungalPercent: 38,
    cutibacteriumAcnesBacterialPercent: 41,
    staphylococcusEpidermidisPercent: 19,
    scalpSebumLipidPpm: 240,
    dysbiosisIndexStatus: 'Mild Malassezia Overgrowth',
  },
];

export const SAMPLE_PHOTOTRICHOGRAM_SCANS: FollicularPhototrichogramScan[] = [
  {
    scanId: 'TRC-SCAN-2026-88',
    folliclesPerSqCm: 198,
    anagenGrowthPhasePercent: 87,
    telogenSheddingPhasePercent: 12,
    dystrophicBulbPercent: 1,
    terminalToVellusRatio: '8.4:1',
    averageShaftDiameterMicrons: 72,
    diagnosingTrichologist: 'Kavita Nair (Creative Hair Director & Trichologist)',
  },
];
