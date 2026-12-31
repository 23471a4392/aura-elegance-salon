export interface PodologyCondition {
  id: string;
  name: string; // e.g. "Onychocryptosis (Ingrown Toenail)", "Hyperkeratosis (Severe Heel Fissures)"
  latinName: string;
  severityGrade: 'Grade I (Mild)' | 'Grade II (Moderate)' | 'Grade III (Clinical)';
  recommendedInstrument: string; // e.g. "Excavator & Corner Clipper", "Diamond Pododisk 80 Grit", "Titanium Brace"
  treatmentProtocol: string;
  contraindications: string[];
  requiresDoctorReferral: boolean;
  standardChargeINR: number;
}

export interface RussianManicureBitSpec {
  bitCode: string;
  name: string; // e.g. "Diamond Flame Bit (021)", "Diamond Ball Bit (031)", "Silicone Polisher"
  headShape: 'Flame' | 'Ball' | 'Cylinder' | 'Cone' | 'Silicone Bullet';
  gritColor: 'Red (Fine)' | 'Blue (Medium)' | 'Green (Coarse)';
  maxSafeRPM: number; // e.g. 18000, 22000
  clinicalPurpose: string;
  angleToNailPlateDegrees: number;
}

export const PODOLOGY_CONDITIONS: PodologyCondition[] = [
  {
    id: 'podo-01',
    name: 'Onychocryptosis (Ingrown Lateral Toenail)',
    latinName: 'Unguis Incarnatus',
    severityGrade: 'Grade II (Moderate)',
    recommendedInstrument: 'Medical Corner Nippers, Excavator & Podofix Titanium Memory Spring Brace',
    treatmentProtocol: 'Careful resection of lateral nail spicule, antiseptic flush, and non-invasive composite brace application to lift nail fold.',
    contraindications: ['Active purulent infection with cellulitis (Refer to Podiatrist)', 'Advanced uncontrolled Diabetic Neuropathy'],
    requiresDoctorReferral: false,
    standardChargeINR: 3200,
  },
  {
    id: 'podo-02',
    name: 'Calcaneal Hyperkeratosis & Deep Heel Fissures',
    latinName: 'Rhagades Calcaneus',
    severityGrade: 'Grade III (Clinical)',
    recommendedInstrument: 'Medical Scalpel Blade #10 & Diamond Pododisk 80/150 Grit with Urea 40% Emollient',
    treatmentProtocol: 'Debridement of hard hyperkeratotic borders, diamond disk micromotor smoothing, and heated paraffin occlusion cocoon.',
    contraindications: ['Open bleeding vascular cracks (Apply styptic gauze first)'],
    requiresDoctorReferral: false,
    standardChargeINR: 2800,
  },
  {
    id: 'podo-03',
    name: 'Subungual Onychauxis (Nail Plate Thickening)',
    latinName: 'Onychauxis Simplex',
    severityGrade: 'Grade I (Mild)',
    recommendedInstrument: 'Tungsten Carbide Cross-Cut Burr at 12,000 RPM',
    treatmentProtocol: 'Progressive thinning of dorsal nail plate surface to restore normal anatomical curvature.',
    contraindications: ['Subungual hematoma or suspected melanoma'],
    requiresDoctorReferral: false,
    standardChargeINR: 2400,
  },
];

export const RUSSIAN_EFILE_BITS: RussianManicureBitSpec[] = [
  {
    bitCode: 'BIT-FLAME-021',
    name: 'Diamond Flame Bit (Diameter 021)',
    headShape: 'Flame',
    gritColor: 'Red (Fine)',
    maxSafeRPM: 18000,
    clinicalPurpose: 'Lifting the proximal eponychium cuticle pocket and clearing lateral pterygium.',
    angleToNailPlateDegrees: 45,
  },
  {
    bitCode: 'BIT-BALL-031',
    name: 'Diamond Sphere / Ball Bit (Diameter 031)',
    headShape: 'Ball',
    gritColor: 'Blue (Medium)',
    maxSafeRPM: 15000,
    clinicalPurpose: 'Excision and smoothing of the lifted dry cuticle skirt along the proximal skin perimeter.',
    angleToNailPlateDegrees: 90,
  },
  {
    bitCode: 'BIT-SILICONE-BUFF',
    name: 'Grey Silicone Carbide Soft Polisher',
    headShape: 'Silicone Bullet',
    gritColor: 'Red (Fine)',
    maxSafeRPM: 10000,
    clinicalPurpose: 'Polishing skin folds with cuticle oil for a 4-week zero-hangnail glass finish.',
    angleToNailPlateDegrees: 30,
  },
];
