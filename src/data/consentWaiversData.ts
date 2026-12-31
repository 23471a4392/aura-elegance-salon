export type AestheticTreatmentType =
  | 'laser_hair_reduction'
  | 'chemical_peel'
  | 'hydrafacial_medical'
  | 'hair_botox_chemical_relaxer';

export interface ConsentWaiverTemplate {
  treatmentType: AestheticTreatmentType;
  title: string;
  contraindications: string[];
  risksAndComplications: string[];
  mandatoryPreCare: string[];
  mandatoryPostCare: string[];
  governingRegulation: string;
}

export interface ExecutedConsentRecord {
  id: string;
  waiverNumber: string; // e.g. "WVR-LHR-2026-041"
  customerId: string;
  customerName: string;
  treatmentType: AestheticTreatmentType;
  treatmentName: string;
  fitzpatrickPhototype: string;
  hasContraindications: boolean;
  activeMedicationsReported: string;
  clientSignatureName: string;
  signedAt: string;
  witnessSpecialistName: string;
  prePostCareAcknowledged: boolean;
  status: 'active_valid' | 'expired' | 'revoked';
}

export const CONSENT_WAIVER_TEMPLATES: Record<AestheticTreatmentType, ConsentWaiverTemplate> = {
  laser_hair_reduction: {
    treatmentType: 'laser_hair_reduction',
    title: 'Alma Soprano ICE Titanium Diode Laser Informed Consent',
    contraindications: [
      'Active pregnancy or breastfeeding',
      'Oral Isotretinoin (Accutane / Roaccutane) within the past 6 months',
      'Active keloid scarring tendency',
      'Active cutaneous infections, cold sores or open lesions in treatment area',
      'Recent direct UV sun tanning or solarium exposure within 14 days',
    ],
    risksAndComplications: [
      'Transient perifollicular erythema (redness) and mild edema (swelling) lasting 2-24 hours',
      'Rare transient hyperpigmentation or hypopigmentation, typically self-limiting',
      'Mild crusting or superficial micro-blistering if post-care cooling is neglected',
    ],
    mandatoryPreCare: [
      'Shave the target area 24 hours prior to session using a clean surgical razor',
      'Do NOT wax, pluck, thread, or use depilatory creams for 4 weeks before laser',
      'Discontinue topical retinoids, AHA/BHA acids 4 days prior to appointment',
    ],
    mandatoryPostCare: [
      'Apply broad-spectrum mineral SPF 50+ sunscreen every 3 hours if outdoors',
      'Avoid hot steam baths, saunas, heated swimming pools, and strenuous gym workouts for 48 hours',
      'Apply chilled aloe vera / post-laser soothing gel 3 times daily',
    ],
    governingRegulation: 'CDSCO Medical Device Rules & Indian Association of Dermatologists (IADVL) Laser Protocols',
  },
  chemical_peel: {
    treatmentType: 'chemical_peel',
    title: 'Medical Grade Glycolic / TCA / Salicylic Chemical Peel Informed Consent',
    contraindications: [
      'Oral Isotretinoin intake within 6 months',
      'Active facial herpes simplex (cold sores)',
      'Severe active eczema, psoriasis, or rosacea in the peel quadrant',
      'Recent facial waxing, dermaplaning, or laser within 7 days',
    ],
    risksAndComplications: [
      'Epidermal peeling, flaking, dryness, and tightness lasting 3-7 days',
      'Temporary stinging, warmth, or frosting during acid neutralization',
      'Post-inflammatory hyperpigmentation (PIH) if scabs or peeling skin are picked or peeled prematurely',
    ],
    mandatoryPreCare: [
      'Cease all exfoliating scrubs, AHA/BHAs, and prescription Retin-A for 5 days',
      'Do NOT wax or bleach facial hair for 10 days prior',
    ],
    mandatoryPostCare: [
      'NEVER pick, peel, or pull flaking skin under any circumstance; allow natural desquamation',
      'Hydrate with pure hyaluronic acid and barrier repair ceramide balm',
      'Strict sun avoidance; reapply mineral sunscreen with zinc oxide every 2 hours',
    ],
    governingRegulation: 'Dermatological Chemical Resurfacing Safety Standard Guidelines',
  },
  hydrafacial_medical: {
    treatmentType: 'hydrafacial_medical',
    title: 'HydraFacial MD Platinum Medical Vortex Exfoliation Informed Consent',
    contraindications: [
      'Severe active cystic acne with pustular rupture',
      'Uncontrolled sunburn or open cutaneous wounds',
      'Allergy to aspirin / salicylic acid (for Beta-HD peel tip)',
    ],
    risksAndComplications: [
      'Mild temporary pink flush for 30-60 minutes post-vortex extraction',
      'Temporary skin tightness due to deep pore purification',
    ],
    mandatoryPreCare: [
      'Avoid harsh mechanical facial scrubs 48 hours prior',
    ],
    mandatoryPostCare: [
      'Enjoy immediate radiant glow; avoid heavy silicone-based foundation for 12 hours to allow serum absorption',
      'Stay well-hydrated with 2+ liters of water daily',
    ],
    governingRegulation: 'Non-Invasive Dermal Infusion Safety Protocol',
  },
  hair_botox_chemical_relaxer: {
    treatmentType: 'hair_botox_chemical_relaxer',
    title: 'Organic Cysteine / Brazilian Hair Smoothing Informed Consent',
    contraindications: [
      'Severe scalp psoriasis, open weeping dermatitis, or excoriations',
      'Uncertified home bleach applied within 72 hours',
    ],
    risksAndComplications: [
      'Slight color lightening (half a shade) on previously color-treated hair',
      'Temporary sulfur aroma during thermal flat-iron heat activation',
    ],
    mandatoryPreCare: [
      'Do not apply heavy styling waxes, mineral oils, or silicone serums before session',
    ],
    mandatoryPostCare: [
      'Do NOT wash, wet, tie, clip, or tuck hair behind ears for 48 hours',
      'Exclusively use sulfate-free and paraben-free Kérastase Discipline Bain shampoo and masque',
    ],
    governingRegulation: 'Formaldehyde-Free Hair Smoothing Safety Standard',
  },
};

export const SAMPLE_EXECUTED_WAIVERS: ExecutedConsentRecord[] = [
  {
    id: 'wvr-01',
    waiverNumber: 'WVR-LHR-2026-041',
    customerId: 'cust-01',
    customerName: 'Ananya Reddy',
    treatmentType: 'laser_hair_reduction',
    treatmentName: 'Full Legs & Underarm Soprano ICE Laser',
    fitzpatrickPhototype: 'Phototype III (Light Brown / Olive)',
    hasContraindications: false,
    activeMedicationsReported: 'None (Confirmed nil Isotretinoin intake)',
    clientSignatureName: 'Ananya Reddy',
    signedAt: '2026-08-01T10:15:00Z',
    witnessSpecialistName: 'Dr. Radhika Sharma (Dermal Specialist)',
    prePostCareAcknowledged: true,
    status: 'active_valid',
  },
];
