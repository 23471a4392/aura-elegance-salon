export interface HerbalOilFormulation {
  id: string;
  name: string; // e.g. "Brahmi & Amla Medicated Scalp Oil"
  sanskritName: string; // e.g. "Brahmi Tailam"
  baseOil: 'Pure Cold-Pressed Sesame' | 'Virgin Coconut Oil' | 'Castor & Almond Blend';
  activeHerbs: string[]; // e.g. ["Centella Asiatica (Brahmi)", "Emblica Officinalis (Amla)", "Nardostachys Jatamansi"]
  ayurvedicDoshaTarget: 'Vata Balancing' | 'Pitta Cooling' | 'Kapha Stimulating' | 'Tridoshic Harmony';
  therapeuticIndications: string;
  recommendedInfusionTempCelsius: number; // 37.5 to 39.5
  flowRateMlPerMin: number; // 120 to 180 ml/min
  sessionDurationMinutes: number;
  priceINR: number;
}

export interface ChakraStonePoint {
  id: string;
  chakraName: string;
  sanskritName: string;
  anatomicalLocation: string;
  element: 'Earth' | 'Water' | 'Fire' | 'Air' | 'Ether' | 'Light' | 'Consciousness';
  stoneType: 'Heated Volcanic Basalt' | 'Chilled White Carrara Marble' | 'Amethyst Quartz' | 'Rose Quartz Crystal';
  temperatureRangeCelsius: string;
  marmaPointsAdjacent: string[];
  therapeuticGoal: string;
}

export const AYURVEDIC_HERBAL_OILS: HerbalOilFormulation[] = [
  {
    id: 'oil-brahmi',
    name: 'Royal Brahmi & Jatamansi Medicated Tailam',
    sanskritName: 'Brahmi Kshirabala Tailam',
    baseOil: 'Pure Cold-Pressed Sesame',
    activeHerbs: ['Brahmi (Bacopa Monnieri)', 'Jatamansi (Spikenard)', 'Shankhpushpi', 'Indian Vetiver (Khus)'],
    ayurvedicDoshaTarget: 'Vata Balancing',
    therapeuticIndications: 'Chronic mental fatigue, sleep disruption, tension headaches, and nervous system agitation.',
    recommendedInfusionTempCelsius: 38.5,
    flowRateMlPerMin: 140,
    sessionDurationMinutes: 60,
    priceINR: 5800,
  },
  {
    id: 'oil-bringadi',
    name: 'Bringadi Intense Follicular Scalp Tailam',
    sanskritName: 'Mahabhringraj Tailam',
    baseOil: 'Virgin Coconut Oil',
    activeHerbs: ['Bhringraj (False Daisy)', 'Amla (Indian Gooseberry)', 'Indigo Leaf', 'Liquorice Root'],
    ayurvedicDoshaTarget: 'Pitta Cooling',
    therapeuticIndications: 'Premature greying, follicular thinning, scalp inflammation, and excess metabolic heat.',
    recommendedInfusionTempCelsius: 37.0,
    flowRateMlPerMin: 160,
    sessionDurationMinutes: 75,
    priceINR: 6200,
  },
  {
    id: 'oil-triphala',
    name: 'Triphala & Camphor Scalp Detoxification Stream',
    sanskritName: 'Triphaladi Tailam',
    baseOil: 'Pure Cold-Pressed Sesame',
    activeHerbs: ['Haritaki', 'Bibhitaki', 'Amalaki', 'Bhimseni Camphor'],
    ayurvedicDoshaTarget: 'Kapha Stimulating',
    therapeuticIndications: 'Excess sebum congestion, dandruff flaking, sluggish micro-circulation.',
    recommendedInfusionTempCelsius: 39.0,
    flowRateMlPerMin: 150,
    sessionDurationMinutes: 50,
    priceINR: 5200,
  },
];

export const CHAKRA_STONE_MAP: ChakraStonePoint[] = [
  {
    id: 'chk-7',
    chakraName: 'Crown Chakra',
    sanskritName: 'Sahasrara',
    anatomicalLocation: 'Top of the Head (Bregma)',
    element: 'Consciousness',
    stoneType: 'Amethyst Quartz',
    temperatureRangeCelsius: 'Room Temp (24°C)',
    marmaPointsAdjacent: ['Adhipati Marma'],
    therapeuticGoal: 'Higher mental clarity, spiritual alignment, and deep tranquility.',
  },
  {
    id: 'chk-6',
    chakraName: 'Third Eye Chakra',
    sanskritName: 'Ajna',
    anatomicalLocation: 'Between Eyebrows (Glabella)',
    element: 'Light',
    stoneType: 'Chilled White Carrara Marble',
    temperatureRangeCelsius: 'Cryo Chilled (14°C - 18°C)',
    marmaPointsAdjacent: ['Sthapani Marma'],
    therapeuticGoal: 'Relieves ocular strain, dissipates frontal headaches, calms the mind.',
  },
  {
    id: 'chk-5',
    chakraName: 'Throat Chakra',
    sanskritName: 'Vishuddha',
    anatomicalLocation: 'Cervical Spine / Throat Base',
    element: 'Ether',
    stoneType: 'Heated Volcanic Basalt',
    temperatureRangeCelsius: 'Warm (48°C - 52°C)',
    marmaPointsAdjacent: ['Manya Marma', 'Sira Matrika'],
    therapeuticGoal: 'Releases deep vocal strain and cervical vertebrae compression.',
  },
  {
    id: 'chk-4',
    chakraName: 'Heart Chakra',
    sanskritName: 'Anahata',
    anatomicalLocation: 'Center of Chest (Sternum)',
    element: 'Air',
    stoneType: 'Rose Quartz Crystal',
    temperatureRangeCelsius: 'Warm Comfort (39°C - 42°C)',
    marmaPointsAdjacent: ['Hridaya Marma'],
    therapeuticGoal: 'Emotional grounding, pulmonary relaxation, heart-rate deceleration.',
  },
  {
    id: 'chk-3',
    chakraName: 'Solar Plexus Chakra',
    sanskritName: 'Manipura',
    anatomicalLocation: 'Upper Abdomen / Diaphragm',
    element: 'Fire',
    stoneType: 'Heated Volcanic Basalt',
    temperatureRangeCelsius: 'Heated (50°C - 54°C)',
    marmaPointsAdjacent: ['Nabhi Marma'],
    therapeuticGoal: 'Stimulates digestive fire (Agni) and core lymphatic flow.',
  },
  {
    id: 'chk-2',
    chakraName: 'Sacral Chakra',
    sanskritName: 'Svadhishthana',
    anatomicalLocation: 'Lower Abdomen / Sacrum',
    element: 'Water',
    stoneType: 'Heated Volcanic Basalt',
    temperatureRangeCelsius: 'Heated (52°C - 55°C)',
    marmaPointsAdjacent: ['Basti Marma'],
    therapeuticGoal: 'Releases lower back sciatic stiffness and pelvic muscle tension.',
  },
  {
    id: 'chk-1',
    chakraName: 'Root Chakra',
    sanskritName: 'Muladhara',
    anatomicalLocation: 'Base of Spine / Coccyx',
    element: 'Earth',
    stoneType: 'Heated Volcanic Basalt',
    temperatureRangeCelsius: 'Heated (53°C - 56°C)',
    marmaPointsAdjacent: ['Guda Marma'],
    therapeuticGoal: 'Deep somatic grounding and nervous system downregulation.',
  },
];
