export interface DecibelZoneReading {
  zoneId: string;
  zoneName: string; // e.g. "Main Balayage & Blow-Dry Hall"
  currentDecibelDb: number; // e.g. 58.4 dB
  targetMaxDbLimit: number; // 62.0 dB
  reverberationTimeRt60Seconds: number; // e.g. 0.42s (Acoustic comfort)
  status: 'whisper_quiet' | 'optimal_acoustic_comfort' | 'dampening_baffle_engaged';
  noiseMitigationAction: string;
}

export interface LuxurySilkCarpetItem {
  carpetId: string;
  carpetTag: string; // e.g. "RUG-KSH-SILK-01"
  carpetName: string; // e.g. "Hand-Knotted Kashmiri Mulberry Silk Rug (1200 KPSI)"
  assignedSanctuaryZone: string; // e.g. "Bridal Penthouse Private Suite"
  dimensionsFeet: string; // e.g. "12 x 9 ft"
  lastDryEnzymeCareDate: string;
  nextScheduledRevitalization: string;
  specialistArtisanNotes: string;
  conditionStatus: 'pristine_museum_grade' | 'freshening_scheduled';
}

export const MASTER_ACOUSTIC_ZONES: DecibelZoneReading[] = [
  {
    zoneId: 'zone-01',
    zoneName: 'Main Styling Floor & Dyson Blow-Dry Bay',
    currentDecibelDb: 58.2,
    targetMaxDbLimit: 62.0,
    reverberationTimeRt60Seconds: 0.45,
    status: 'optimal_acoustic_comfort',
    noiseMitigationAction: 'Acoustic wool fabric baffles active at 40% absorption',
  },
  {
    zoneId: 'zone-02',
    zoneName: 'Shirodhara Hydrotherapy & Spa Sanctum',
    currentDecibelDb: 28.5,
    targetMaxDbLimit: 32.0,
    reverberationTimeRt60Seconds: 0.28,
    status: 'whisper_quiet',
    noiseMitigationAction: 'Triple-glazed acoustic acoustic isolation doors latched',
  },
  {
    zoneId: 'zone-03',
    zoneName: 'Bridal Penthouse Champagne Reception Suite',
    currentDecibelDb: 42.1,
    targetMaxDbLimit: 48.0,
    reverberationTimeRt60Seconds: 0.38,
    status: 'optimal_acoustic_comfort',
    noiseMitigationAction: 'Motorized velvet acoustic wall curtains deployed',
  },
];

export const MASTER_SILK_CARPETS: LuxurySilkCarpetItem[] = [
  {
    carpetId: 'rug-01',
    carpetTag: 'RUG-KSH-SILK-01',
    carpetName: 'Hand-Knotted Kashmiri Mulberry Silk Carpet (1200 KPSI)',
    assignedSanctuaryZone: 'Bridal Penthouse Private Suite',
    dimensionsFeet: '12 x 9 ft',
    lastDryEnzymeCareDate: '2026-08-25',
    nextScheduledRevitalization: '2026-09-25',
    specialistArtisanNotes: 'Zero pile compression. Treated with organic lavender & natural cedarwood botanical mist.',
    conditionStatus: 'pristine_museum_grade',
  },
  {
    carpetId: 'rug-02',
    carpetTag: 'RUG-ISF-SILK-02',
    carpetName: 'Isfahan 24K Gilded Thread Silk Runner',
    assignedSanctuaryZone: 'VIP Client Entrance Gallery',
    dimensionsFeet: '18 x 4 ft',
    lastDryEnzymeCareDate: '2026-08-20',
    nextScheduledRevitalization: '2026-09-20',
    specialistArtisanNotes: 'Rotated 180 degrees to equalize foot traffic wear. Edge fringes hand-straightened.',
    conditionStatus: 'pristine_museum_grade',
  },
];
