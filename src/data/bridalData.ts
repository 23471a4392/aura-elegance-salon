export interface BridalMilestoneStep {
  id: string;
  daysBeforeWedding: number; // e.g. 60, 30, 15, 7, 2, 0
  stageName: string; // e.g. "Dermal Rejuvenation & Detox", "Couture Hair Trial"
  description: string;
  recommendedServiceIds: string[];
  recommendedServiceNames: string[];
  allocatedSpecialistRole: string;
  isMandatory: boolean;
  status: 'completed' | 'scheduled' | 'pending';
  scheduledDate?: string;
  notes?: string;
}

export interface BridalGuestAllocation {
  id: string;
  guestName: string;
  relationshipToBride: 'Bride' | 'Groom' | 'Mother of the Bride' | 'Mother of the Groom' | 'Sister / Bridesmaid' | 'Maid of Honor' | 'Family Guest';
  phone: string;
  selectedServices: {
    serviceId: string;
    serviceName: string;
    priceINR: number;
    durationMinutes: number;
    assignedSpecialistId: string;
    assignedSpecialistName: string;
  }[];
  hairStylePreference?: string;
  makeupStylePreference?: string;
  sareeDrapingRequired: boolean;
  suiteAssigned: string;
  totalAmountINR: number;
}

export interface BridalContractRecord {
  id: string;
  contractNumber: string; // e.g. "BRD-CTR-2026-081"
  brideName: string;
  groomName: string;
  weddingDate: string;
  muhurthamTime: string;
  receptionDate?: string;
  venueName: string;
  venueCity: string;
  bookingBranchId: string;
  bookingBranchName: string;
  bridalSuiteBooked: 'Imperial Gold Royal Suite' | 'Lavelle Diamond Penthouse' | 'Floral Rose Sanctuary' | 'On-Location Luxury Vanity Truck';
  leadMakeupArtistId: string;
  leadMakeupArtistName: string;
  leadHairDirectorId: string;
  leadHairDirectorName: string;
  totalGuestsCount: number;
  guests: BridalGuestAllocation[];
  timelineMilestones: BridalMilestoneStep[];
  pricingSummary: {
    basePackagePriceINR: number;
    additionalGuestsTotalINR: number;
    onLocationOutstationChargesINR: number;
    customHauteHairExtensionChargesINR: number;
    subtotalINR: number;
    earlyBirdDiscountPercentage: number;
    discountAmountINR: number;
    taxableAmountINR: number;
    gstRatePercentage: number; // 18%
    gstAmountINR: number;
    grandTotalINR: number;
  };
  paymentSchedule: {
    tokenAdvance25INR: number;
    tokenPaidDate?: string;
    tokenPaymentUtr?: string;
    trialPayment50INR: number;
    trialPaidDate?: string;
    trialPaymentUtr?: string;
    finalBalance25INR: number;
    finalPaidDate?: string;
    finalPaymentUtr?: string;
    totalPaidINR: number;
    balanceDueINR: number;
    paymentStatus: 'token_received' | 'partially_paid' | 'fully_settled';
  };
  termsAccepted: boolean;
  signedAt: string;
  signedByClientName: string;
  counterSignedByManagerName: string;
  specialRequestsNotes: string;
}

export const SAMPLE_BRIDAL_TIMELINES: BridalMilestoneStep[] = [
  {
    id: 'mile-60',
    daysBeforeWedding: 60,
    stageName: 'Dermal Preparation & Chemical Peel Prep',
    description: 'Deep medical exfoliation, pigment correction, and cellular turnover priming.',
    recommendedServiceIds: ['srv-hydra-md', 'srv-carbon-peel'],
    recommendedServiceNames: ['HydraFacial Platinum MD Medical Cleanse', 'Q-Switched Spectra Carbon Laser Peel'],
    allocatedSpecialistRole: 'Lead Laser Aesthetician & Dermal Clinician',
    isMandatory: true,
    status: 'completed',
    scheduledDate: '2026-07-02',
    notes: 'Fitzpatrick Type III skin evaluated. Excellent reaction to carbon peel test.',
  },
  {
    id: 'mile-30',
    daysBeforeWedding: 30,
    stageName: 'Haute Hair Transformation & Trial Run',
    description: 'Root correction, balayage contouring, Brazilian cysteine smoothing, and complete bridal makeup mock trial.',
    recommendedServiceIds: ['srv-cysteine-smooth', 'srv-bridal-couture-trial'],
    recommendedServiceNames: ['Brazilian Cysteine Anti-Frizz Smoothing', 'Royal South-Indian / Contemporary Bridal Trial Run'],
    allocatedSpecialistRole: 'Creative Hair Director & Bridal Master Stylist',
    isMandatory: true,
    status: 'completed',
    scheduledDate: '2026-08-01',
    notes: 'Bride chose dewy glass skin with soft smokey champagne eyes and natural Mogra flower garland placement.',
  },
  {
    id: 'mile-14',
    daysBeforeWedding: 14,
    stageName: 'Ayurvedic Shirodhara & Radiance Polishing',
    description: 'Holistic stress dissipation, warm herbal scalp stream, and full body cane-sugar glow polishing.',
    recommendedServiceIds: ['srv-shirodhara-ayur', 'srv-body-polish'],
    recommendedServiceNames: ['Ayurvedic Shirodhara & Brahmi Scalp Stream', 'Alabaster Rose & Cane Sugar Full Body Polishing'],
    allocatedSpecialistRole: 'Wellness & Spa Therapist',
    isMandatory: false,
    status: 'scheduled',
    scheduledDate: '2026-08-16',
    notes: 'Stress relief session scheduled for 3 hours in Private Sanctuary Suite.',
  },
  {
    id: 'mile-04',
    daysBeforeWedding: 4,
    stageName: 'Precision Arch Brow & Russian Nail Architecture',
    description: 'Golden ratio brow micro-threading, 4-week Russian builder gel manicure, and luxury podology spa.',
    recommendedServiceIds: ['srv-mani-russian', 'srv-pedi-paraffin', 'srv-brow-mapping'],
    recommendedServiceNames: ['Russian Dry Manicure & Swarovski Crystals', 'Heated Paraffin Foot Cocoon Spa', 'Golden Ratio Eyebrow Architecture'],
    allocatedSpecialistRole: 'Senior Nail Artist & Podology Therapist',
    isMandatory: true,
    status: 'scheduled',
    scheduledDate: '2026-08-26',
  },
  {
    id: 'mile-02',
    daysBeforeWedding: 2,
    stageName: 'Hydra-Boost Infusion & Luxury Waxing',
    description: 'Pre-wedding deep lymphatic drainage, hydro-jelly sheet occlusion, and organic peel-off wax.',
    recommendedServiceIds: ['srv-peeloff-wax', 'srv-hydra-boost'],
    recommendedServiceNames: ['Italian White Chocolate Peel-Off Waxing', 'Pure 24K Gold Cellular Rejuvenation Facial'],
    allocatedSpecialistRole: 'Senior Aesthetician',
    isMandatory: true,
    status: 'pending',
    scheduledDate: '2026-08-28',
  },
  {
    id: 'mile-00',
    daysBeforeWedding: 0,
    stageName: 'D-Day Haute Bridal Dressing & Muhurtham Elegance',
    description: 'High-definition airbrush makeup, artisanal saree draping with double pleats, jewelry fixing, and floral jasmine placement.',
    recommendedServiceIds: ['srv-airbrush-bridal', 'srv-saree-drape-couture'],
    recommendedServiceNames: ['High-Definition Airbrush Bridal Makeup', 'Master Couturier Silk Saree Pleating & Draping'],
    allocatedSpecialistRole: 'Senior Bridal Couturier & Makeup Artist',
    isMandatory: true,
    status: 'pending',
    scheduledDate: '2026-08-30',
    notes: 'Call time: 04:30 AM at Grand Ballroom Presidential Suite, Leela Palace Bengaluru.',
  },
];

export const MASTER_BRIDAL_CONTRACTS: BridalContractRecord[] = [
  {
    id: 'brd-ctr-001',
    contractNumber: 'BRD-CTR-2026-081',
    brideName: 'Ananya Reddy',
    groomName: 'Vikramaditya Rao',
    weddingDate: '2026-10-18',
    muhurthamTime: '06:45 AM (Vrishabha Lagna)',
    receptionDate: '2026-10-19',
    venueName: 'The Leela Palace Bengaluru, Grand Ballroom',
    venueCity: 'Bengaluru',
    bookingBranchId: 'branch-blr-indiranagar',
    bookingBranchName: 'Indiranagar 100ft Flagship',
    bridalSuiteBooked: 'Imperial Gold Royal Suite',
    leadMakeupArtistId: 'u-staff-04',
    leadMakeupArtistName: 'Meera Sengupta (Senior Bridal Couturier)',
    leadHairDirectorId: 'u-staff-02',
    leadHairDirectorName: 'Kavita Nair (Creative Hair Director)',
    totalGuestsCount: 6,
    guests: [
      {
        id: 'bg-01',
        guestName: 'Ananya Reddy',
        relationshipToBride: 'Bride',
        phone: '+91 98450 44321',
        selectedServices: [
          { serviceId: 'srv-airbrush-bridal', serviceName: 'HD Airbrush Bridal Makeup & Trial', priceINR: 28000, durationMinutes: 180, assignedSpecialistId: 'u-staff-04', assignedSpecialistName: 'Meera Sengupta' },
          { serviceId: 'srv-saree-drape', serviceName: 'Artisanal Silk Saree Draping & Jewelry Fixing', priceINR: 4500, durationMinutes: 45, assignedSpecialistId: 'u-staff-04', assignedSpecialistName: 'Meera Sengupta' },
          { serviceId: 'srv-hair-couture', serviceName: 'Royal Traditional Braid & Fresh Jasmine Setting', priceINR: 8500, durationMinutes: 60, assignedSpecialistId: 'u-staff-02', assignedSpecialistName: 'Kavita Nair' },
        ],
        sareeDrapingRequired: true,
        suiteAssigned: 'Imperial Gold Royal Suite',
        totalAmountINR: 41000,
      },
      {
        id: 'bg-02',
        guestName: 'Lakshmi Reddy',
        relationshipToBride: 'Mother of the Bride',
        phone: '+91 98450 44320',
        selectedServices: [
          { serviceId: 'srv-reception-glam', serviceName: 'Matte HD Evening Glamour Makeup', priceINR: 9500, durationMinutes: 60, assignedSpecialistId: 'u-staff-04', assignedSpecialistName: 'Meera Sengupta' },
          { serviceId: 'srv-saree-drape', serviceName: 'Traditional Kanjeevaram Saree Draping', priceINR: 2500, durationMinutes: 30, assignedSpecialistId: 'u-staff-04', assignedSpecialistName: 'Meera Sengupta' },
        ],
        sareeDrapingRequired: true,
        suiteAssigned: 'Imperial Gold Royal Suite',
        totalAmountINR: 12000,
      },
      {
        id: 'bg-03',
        guestName: 'Dr. Radhika Rao',
        relationshipToBride: 'Mother of the Groom',
        phone: '+91 98860 11990',
        selectedServices: [
          { serviceId: 'srv-reception-glam', serviceName: 'Subtle Elegant Mineral HD Makeup', priceINR: 9500, durationMinutes: 60, assignedSpecialistId: 'u-staff-04', assignedSpecialistName: 'Meera Sengupta' },
          { serviceId: 'srv-saree-drape', serviceName: 'Saree Draping & Hair Updo', priceINR: 4500, durationMinutes: 45, assignedSpecialistId: 'u-staff-02', assignedSpecialistName: 'Kavita Nair' },
        ],
        sareeDrapingRequired: true,
        suiteAssigned: 'Salon Vanity Chamber A',
        totalAmountINR: 14000,
      },
      {
        id: 'bg-04',
        guestName: 'Sneha Reddy',
        relationshipToBride: 'Sister / Bridesmaid',
        phone: '+91 97412 88910',
        selectedServices: [
          { serviceId: 'srv-bridesmaid-glam', serviceName: 'Contemporary Glow Makeup & Textured Ponytail', priceINR: 8500, durationMinutes: 60, assignedSpecialistId: 'u-staff-02', assignedSpecialistName: 'Kavita Nair' },
          { serviceId: 'srv-saree-drape', serviceName: 'Designer Lehenga Draping & Dupatta Pinning', priceINR: 2000, durationMinutes: 20, assignedSpecialistId: 'u-staff-04', assignedSpecialistName: 'Meera Sengupta' },
        ],
        sareeDrapingRequired: false,
        suiteAssigned: 'Salon Vanity Chamber B',
        totalAmountINR: 10500,
      },
    ],
    timelineMilestones: SAMPLE_BRIDAL_TIMELINES,
    pricingSummary: {
      basePackagePriceINR: 55000,
      additionalGuestsTotalINR: 36500,
      onLocationOutstationChargesINR: 12000,
      customHauteHairExtensionChargesINR: 6500,
      subtotalINR: 110000,
      earlyBirdDiscountPercentage: 10,
      discountAmountINR: 11000,
      taxableAmountINR: 99000,
      gstRatePercentage: 18,
      gstAmountINR: 17820,
      grandTotalINR: 116820,
    },
    paymentSchedule: {
      tokenAdvance25INR: 29205,
      tokenPaidDate: '2026-07-15',
      tokenPaymentUtr: 'UTR99881144LEELA',
      trialPayment50INR: 58410,
      trialPaidDate: '2026-08-01',
      trialPaymentUtr: 'UTR99884411TRIAL',
      finalBalance25INR: 29205,
      finalPaidDate: undefined,
      totalPaidINR: 87615,
      balanceDueINR: 29205,
      paymentStatus: 'partially_paid',
    },
    termsAccepted: true,
    signedAt: '2026-07-15T16:30:00Z',
    signedByClientName: 'Ananya Reddy (Bride)',
    counterSignedByManagerName: 'Rajesh Kumar (Operations Manager)',
    specialRequestsNotes: 'Early morning call time at 04:30 AM. Fresh Madurai jasmine flowers to be kept in ice cooling box.',
  },
];
