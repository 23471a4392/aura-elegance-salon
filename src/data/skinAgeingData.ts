export interface DermalMilestoneScan {
  milestoneDay: number; // Day 0, Day 30, Day 60, Day 90
  scanDate: string;
  poreVisibilityScorePercent: number; // e.g. 78% -> 22%
  hyperpigmentationMelaninIndex: number; // e.g. 64 -> 18
  collagenDensityScore: number; // e.g. 42 -> 88
  dermalElasticityKpa: number; // e.g. 38 -> 62 kPa
  clinicalObservation: string;
}

export interface ClientDermalTimelineRecord {
  timelineId: string;
  customerId: string;
  customerName: string;
  dermatologistName: string;
  commencedTreatmentPlan: string;
  milestoneScans: DermalMilestoneScan[];
}

export const SAMPLE_DERMAL_TIMELINES: ClientDermalTimelineRecord[] = [
  {
    timelineId: 'time-ananya-01',
    customerId: 'cust-01',
    customerName: 'Ananya Reddy',
    dermatologistName: 'Dr. Radhika Sharma (Clinical Dermatologist)',
    commencedTreatmentPlan: 'HydraFacial MD Platinum + TCA 15% Jessner Peels (3-Month Protocol)',
    milestoneScans: [
      {
        milestoneDay: 0,
        scanDate: '2026-06-05',
        poreVisibilityScorePercent: 74,
        hyperpigmentationMelaninIndex: 58,
        collagenDensityScore: 48,
        dermalElasticityKpa: 42,
        clinicalObservation: 'Baseline: Superficial solar lentigines on malar prominence, follicular plugging on nasal bridge.',
      },
      {
        milestoneDay: 30,
        scanDate: '2026-07-05',
        poreVisibilityScorePercent: 52,
        hyperpigmentationMelaninIndex: 41,
        collagenDensityScore: 61,
        dermalElasticityKpa: 50,
        clinicalObservation: 'Post Session 1: Marked erythema downregulation, stratum corneum cell turnover accelerated.',
      },
      {
        milestoneDay: 60,
        scanDate: '2026-08-05',
        poreVisibilityScorePercent: 34,
        hyperpigmentationMelaninIndex: 26,
        collagenDensityScore: 76,
        dermalElasticityKpa: 58,
        clinicalObservation: 'Post Session 2: 55% reduction in hyperpigmentation spots. Dermal firmness noticeably restored.',
      },
      {
        milestoneDay: 90,
        scanDate: '2026-09-02',
        poreVisibilityScorePercent: 18,
        hyperpigmentationMelaninIndex: 14,
        collagenDensityScore: 89,
        dermalElasticityKpa: 64,
        clinicalObservation: 'Final Assessment: Complete epidermal glass-skin luminosity. Pore diameter minimized by 75%.',
      },
    ],
  },
];
