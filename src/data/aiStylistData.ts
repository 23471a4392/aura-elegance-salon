export interface ConciergeKnowledgeEntry {
  id: string;
  keywords: string[];
  questionPattern: string;
  suggestedAnswer: string;
  recommendedServiceIds: string[];
  recommendedProductIds: string[];
  category: 'laser' | 'hair_color' | 'skincare' | 'bridal' | 'spa' | 'perfume';
}

export interface BespokeRitualPlan {
  id: string;
  title: string;
  targetObjective: string;
  durationWeeks: number;
  totalEstimatedINR: number;
  recommendedSteps: {
    weekNumber: number;
    title: string;
    serviceName: string;
    description: string;
    estimatedCostINR: number;
  }[];
}

export const CONCIERGE_KNOWLEDGE_BASE: ConciergeKnowledgeEntry[] = [
  {
    id: 'kb-laser',
    keywords: ['laser', 'soprano', 'hair removal', 'permanent', 'painful'],
    questionPattern: 'Is Alma Soprano Titanium laser safe for Indian skin types and does it hurt?',
    suggestedAnswer: 'Our Alma Soprano Titanium uses SHR™ (Super Hair Removal) diode technology with ICE Plus™ continuous contact cooling at -4°C. It is completely virtually painless and specifically FDA-approved and CDSCO certified for Indian Fitzpatrick Phototypes III to V without hyperpigmentation risk.',
    recommendedServiceIds: ['srv-laser-01'],
    recommendedProductIds: [],
    category: 'laser',
  },
  {
    id: 'kb-balayage',
    keywords: ['balayage', 'hair color', 'bleach', 'blonde', 'olaplex'],
    questionPattern: 'Will French Balayage damage my dark hair?',
    suggestedAnswer: 'Our Master Hair Directors exclusively pair L\'Oréal Blond Studio lightener with Olaplex No. 1 Bond Multiplier and Kérastase Fusio-Dose acid sealing. We never lift more than 3 levels in a single session on virgin dark hair to preserve 100% tensile cortex elasticity.',
    recommendedServiceIds: ['srv-hair-01'],
    recommendedProductIds: ['prod-01'],
    category: 'hair_color',
  },
  {
    id: 'kb-peel',
    keywords: ['peel', 'pigmentation', 'glow', 'chemical peel', 'acne'],
    questionPattern: 'How many days of downtime should I expect after a Medical Grade Chemical Peel?',
    suggestedAnswer: 'Depending on whether you choose our Lactic/Glycolic Glow Peel or deep TCA Jessner Resurfacing, micro-flaking occurs between Day 3 and Day 5. We provide a post-peel ceramide barrier balm and broad-spectrum mineral SPF 50+. Strict sun avoidance for 7 days is essential.',
    recommendedServiceIds: ['srv-peel-01'],
    recommendedProductIds: ['prod-02'],
    category: 'skincare',
  },
  {
    id: 'kb-bridal',
    keywords: ['wedding', 'bridal', 'muhurtham', 'reception', 'entourage'],
    questionPattern: 'When should a bride commence her luxury beauty journey before the wedding?',
    suggestedAnswer: 'We recommend initiating our Haute Bridal Atelier D-60 days prior to your Muhurtham. This allows adequate time for 2 HydraFacial sessions, customized hair botox/gloss trials, full-body sandalwood ubtans, and final Russian manicure architecture on D-2.',
    recommendedServiceIds: ['srv-bridal-01'],
    recommendedProductIds: [],
    category: 'bridal',
  },
];

export const PRESET_RITUAL_PLANS: BespokeRitualPlan[] = [
  {
    id: 'plan-bridal-d60',
    title: 'The 60-Day Imperial Bridal Radiance Transformation',
    targetObjective: 'Flawless porcelain skin texture, healthy voluminous hair, and stress-free wedding prep.',
    durationWeeks: 8,
    totalEstimatedINR: 48500,
    recommendedSteps: [
      {
        weekNumber: 1,
        title: 'Deep Pore Vortex Extraction & Skin Priming',
        serviceName: 'HydraFacial MD Platinum Medical Vortex',
        description: 'Deep salicylic exfoliation, antioxidant infusion, and LED phototherapy.',
        estimatedCostINR: 8500,
      },
      {
        weekNumber: 3,
        title: 'Cortical Bond Strengthening & Gloss Trial',
        serviceName: 'French Balayage & Olaplex Reconstruction',
        description: 'Subtle sun-kissed contouring with bespoke Kérastase Fusio-Dose blend.',
        estimatedCostINR: 14500,
      },
      {
        weekNumber: 6,
        title: 'Panchakarma Stress Downregulation & Scalp Revival',
        serviceName: 'Royal Shirodhara & Medicated Tailam Infusion',
        description: '60-minute warm herbal stream on Ajna chakra with full somatic marma massage.',
        estimatedCostINR: 6500,
      },
      {
        weekNumber: 8,
        title: 'Couture Finishing & Muhurtham Elegance',
        serviceName: 'Russian Dry Manicure + 24K Gold Facial + Bridal Hair',
        description: 'Full bridal suite day with Swarovski crystal nail architecture.',
        estimatedCostINR: 19000,
      },
    ],
  },
  {
    id: 'plan-hair-recovery',
    title: 'Post-Bleach Follicular Rehabilitation & Bond Cure',
    targetObjective: 'Reverse thermal and chemical damage, eliminate split ends, restore glass mirror shine.',
    durationWeeks: 6,
    totalEstimatedINR: 22000,
    recommendedSteps: [
      {
        weekNumber: 1,
        title: 'Intensive Keratin Bond Fusion',
        serviceName: 'Olaplex No. 1 + No. 2 Molecular Repair Protocol',
        description: 'Deep cortex disulfide bond reconnecting followed by steam cap infusion.',
        estimatedCostINR: 5500,
      },
      {
        weekNumber: 3,
        title: 'Trichology Scalp Detox & Follicle Unclogging',
        serviceName: 'Kérastase Fusio-Dose Concentré + Chronologiste Caviar',
        description: 'Enzymatic scalp scrub, biomimetic caviar pearls, and micronized steam.',
        estimatedCostINR: 7500,
      },
      {
        weekNumber: 6,
        title: 'Organic Cysteine Smoothing & Split-End Seal',
        serviceName: 'Formaldehyde-Free Organic Cysteine Treatment',
        description: 'Thermal sealing of cuticle scales for 4 months of frizz-free shine.',
        estimatedCostINR: 9000,
      },
    ],
  },
];
