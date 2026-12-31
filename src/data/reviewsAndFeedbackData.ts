export interface CustomerReviewRecord {
  id: string;
  customerName: string;
  customerAvatar: string;
  customerTier: string;
  serviceId: string;
  serviceName: string;
  specialistId: string;
  specialistName: string;
  branchName: string;
  rating: number;
  reviewTitle: string;
  comment: string;
  date: string;
  verifiedVisit: boolean;
  staffResponse?: string;
  staffRespondedAt?: string;
}

export const MASTER_CUSTOMER_REVIEWS: CustomerReviewRecord[] = [
  {
    id: 'rev-001',
    customerName: 'Ananya Deshmukh',
    customerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
    customerTier: 'Diamond Imperial',
    serviceId: 'srv-spa-01',
    serviceName: 'Kérastase Chronologiste Caviar Luxury Hair Ritual',
    specialistId: 'u-beautician-kavita',
    specialistName: 'Kavita Nair',
    branchName: 'Indiranagar 100ft Flagship',
    rating: 5,
    reviewTitle: 'Unparalleled Luxury & Scalp Relaxation',
    comment: 'The caviar beads treatment completely revitalized my dull locks after weeks of sun and travel. Kavita is a true master—her acupressure scalp massage melted away all tension. The Indiranagar private suite ambiance is unmatched in Bengaluru.',
    date: '2026-08-21',
    verifiedVisit: true,
    staffResponse: 'Dearest Ananya, it is always a privilege to host you in our Hair Couture Atelier. Kavita and the entire Indiranagar concierge team look forward to welcoming you back!',
    staffRespondedAt: '2026-08-21T18:00:00Z',
  },
  {
    id: 'rev-002',
    customerName: 'Meera Sengupta',
    customerAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&auto=format&fit=crop&q=80',
    customerTier: 'Platinum Prestige',
    serviceId: 'srv-fac-01',
    serviceName: 'HydraFacial Platinum MD Medical Deep Cleanse',
    specialistId: 'u-beautician-priya',
    specialistName: 'Dr. Priya Sharma',
    branchName: 'Indiranagar 100ft Flagship',
    rating: 5,
    reviewTitle: 'Instant Red Carpet Dewy Radiance',
    comment: 'Dr. Priya explained every vortex extraction step with clinical clarity. Zero redness, zero discomfort, and my pores are completely clear. Worth every rupee for event prep.',
    date: '2026-08-26',
    verifiedVisit: true,
  },
  {
    id: 'rev-003',
    customerName: 'Pooja Varma',
    customerAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&auto=format&fit=crop&q=80',
    customerTier: 'Gold Glamour',
    serviceId: 'srv-mani-01',
    serviceName: 'Russian Dry Manicure & Gelish Long-Wear Polish',
    specialistId: 'u-beautician-sneha',
    specialistName: 'Sneha Roy',
    branchName: 'Indiranagar 100ft Flagship',
    rating: 5,
    reviewTitle: 'Flawless Cuticle Precision and Architecture',
    comment: 'Sneha is meticulous. The diamond e-file cuticle work is flawless and the gel polish is applied right under the eponychium for maximum longevity. Still zero chipping after 3 weeks.',
    date: '2026-08-15',
    verifiedVisit: true,
  },
];
