export type SentimentPolarity = 'promoter' | 'passive' | 'detractor';

export interface DetailedGuestFeedbackRecord {
  id: string;
  feedbackNumber: string; // e.g. "FDB-2026-092"
  customerId: string;
  customerName: string;
  appointmentId: string;
  serviceRendered: string;
  specialistName: string;
  branchName: string;
  npsScore: number; // 0 to 10
  sentimentPolarity: SentimentPolarity;
  ratingArtistry: number; // 1 to 5
  ratingAmbiance: number; // 1 to 5
  ratingCleanliness: number; // 1 to 5
  ratingHospitality: number; // 1 to 5
  ratingValueForMoney: number; // 1 to 5
  clientReviewText: string;
  submittedAt: string;
  resolutionStatus: 'no_action_needed' | 'escalated_to_manager' | 'remedied_voucher_issued';
  remedialActionNotes?: string;
  managerSignOff?: string;
}

export const SAMPLE_DETAILED_FEEDBACKS: DetailedGuestFeedbackRecord[] = [
  {
    id: 'fdb-01',
    feedbackNumber: 'FDB-2026-091',
    customerId: 'cust-01',
    customerName: 'Ananya Reddy',
    appointmentId: 'apt-001',
    serviceRendered: 'French Balayage & Olaplex Molecular Reconstruction',
    specialistName: 'Kavita Nair',
    branchName: 'Indiranagar 100ft Flagship',
    npsScore: 10,
    sentimentPolarity: 'promoter',
    ratingArtistry: 5,
    ratingAmbiance: 5,
    ratingCleanliness: 5,
    ratingHospitality: 5,
    ratingValueForMoney: 5,
    clientReviewText: 'Kavita is an absolute wizard with balayage! Zero brassiness, my hair feels softer than before the bleach. The saffron kahwa in the chair was such an imperial touch.',
    submittedAt: '2026-09-02T16:30:00Z',
    resolutionStatus: 'no_action_needed',
  },
  {
    id: 'fdb-02',
    feedbackNumber: 'FDB-2026-092',
    customerId: 'cust-04',
    customerName: 'Pooja Hegde',
    appointmentId: 'apt-004',
    serviceRendered: 'Russian Dry Manicure with BIAB Gel Overlay',
    specialistName: 'Elena Rostova',
    branchName: 'Lavelle Road Sanctuary',
    npsScore: 6,
    sentimentPolarity: 'detractor',
    ratingArtistry: 4,
    ratingAmbiance: 4,
    ratingCleanliness: 5,
    ratingHospitality: 3,
    ratingValueForMoney: 3,
    clientReviewText: 'The manicure itself was meticulous, but I had to wait 20 minutes past my appointment time because the previous client ran over. Front desk was polite but did not offer a beverage while I waited.',
    submittedAt: '2026-09-03T11:45:00Z',
    resolutionStatus: 'escalated_to_manager',
  },
  {
    id: 'fdb-03',
    feedbackNumber: 'FDB-2026-093',
    customerId: 'cust-02',
    customerName: 'Meera Kapoor',
    appointmentId: 'apt-002',
    serviceRendered: 'Royal Shirodhara & Medicated Tailam Infusion',
    specialistName: 'Priya Sundaram',
    branchName: 'Sadashivanagar Royal Villa',
    npsScore: 10,
    sentimentPolarity: 'promoter',
    ratingArtistry: 5,
    ratingAmbiance: 5,
    ratingCleanliness: 5,
    ratingHospitality: 5,
    ratingValueForMoney: 5,
    clientReviewText: 'Heavenly experience. The warm Brahmi tailam flow melted away months of stress. The room lighting and 528Hz music were surreal.',
    submittedAt: '2026-09-03T12:15:00Z',
    resolutionStatus: 'no_action_needed',
  },
];
