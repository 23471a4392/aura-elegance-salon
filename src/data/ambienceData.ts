export type SalonSanctuaryZone =
  | 'Main Styling Floor & Hair Directors'
  | 'Balayage & Color Formulation Chairs'
  | 'Alma Diode Laser & Medical Aesthetic Suites'
  | 'Ayurvedic Shirodhara & Panchakarma Spa'
  | 'Bridal Imperial Penthouse';

export interface LightingZoneConfig {
  zoneId: string;
  zoneName: SalonSanctuaryZone;
  colorTemperatureKelvin: number; // 2200K (Candlelight) to 5600K (Daylight)
  luxIntensityPercent: number; // 10% to 100%
  colorRenderingIndexCRI: number; // 90 to 98 CRI
  presetMode: 'True-Tone Daylight (CRI 98)' | 'Warm Candlelight (2200K)' | 'Circadian Sunset Dim' | 'Clinical Precision (4000K)';
}

export interface SoundscapeAudioChannel {
  channelId: string;
  name: string; // e.g. "528Hz Solfeggio Cellular Healing", "Mysore Rain & Bamboo Flute"
  frequencyHertz?: number; // 432, 528, 639
  targetZone: SalonSanctuaryZone;
  soundType: 'Binaural Frequency' | 'Acoustic Raga' | 'Natural Rain Bio-Acoustics' | 'Tibetan Singing Bowls';
  currentVolumePercent: number;
  isPlaying: boolean;
}

export const SANCTUARY_LIGHTING_ZONES: LightingZoneConfig[] = [
  {
    zoneId: 'light-color',
    zoneName: 'Balayage & Color Formulation Chairs',
    colorTemperatureKelvin: 5500,
    luxIntensityPercent: 95,
    colorRenderingIndexCRI: 98,
    presetMode: 'True-Tone Daylight (CRI 98)',
  },
  {
    zoneId: 'light-spa',
    zoneName: 'Ayurvedic Shirodhara & Panchakarma Spa',
    colorTemperatureKelvin: 2200,
    luxIntensityPercent: 25,
    colorRenderingIndexCRI: 92,
    presetMode: 'Warm Candlelight (2200K)',
  },
  {
    zoneId: 'light-laser',
    zoneName: 'Alma Diode Laser & Medical Aesthetic Suites',
    colorTemperatureKelvin: 4000,
    luxIntensityPercent: 75,
    colorRenderingIndexCRI: 95,
    presetMode: 'Clinical Precision (4000K)',
  },
  {
    zoneId: 'light-bridal',
    zoneName: 'Bridal Imperial Penthouse',
    colorTemperatureKelvin: 3200,
    luxIntensityPercent: 85,
    colorRenderingIndexCRI: 96,
    presetMode: 'Circadian Sunset Dim',
  },
];

export const SANCTUARY_SOUNDSCAPES: SoundscapeAudioChannel[] = [
  {
    channelId: 'snd-528',
    name: '528Hz Solfeggio Frequency (Parasympathetic Rest)',
    frequencyHertz: 528,
    targetZone: 'Ayurvedic Shirodhara & Panchakarma Spa',
    soundType: 'Binaural Frequency',
    currentVolumePercent: 35,
    isPlaying: true,
  },
  {
    channelId: 'snd-flute',
    name: 'Morning Raga Yaman & Bamboo Flute on Tanpura',
    targetZone: 'Main Styling Floor & Hair Directors',
    soundType: 'Acoustic Raga',
    currentVolumePercent: 45,
    isPlaying: true,
  },
  {
    channelId: 'snd-bowls',
    name: 'Hand-Hammered Full Moon Tibetan Singing Bowls',
    frequencyHertz: 432,
    targetZone: 'Alma Diode Laser & Medical Aesthetic Suites',
    soundType: 'Tibetan Singing Bowls',
    currentVolumePercent: 30,
    isPlaying: false,
  },
];
