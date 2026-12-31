export interface FranchiseHubContract {
  branchId: string;
  branchName: string;
  location: string;
  franchiseeOperatorName: string;
  agreementStartDate: string;
  monthlyRoyaltyPercentage: number; // 7.5%
  marketingFundPercentage: number; // 2.5%
  monthlyGrossTurnoverINR: number;
  monthlyRoyaltyDueINR: number;
  monthlyMarketingDueINR: number;
  royaltySettlementStatus: 'paid_cleared' | 'payment_pending' | 'overdue_audit';
  lastAuditScorePercent: number; // e.g. 98.5%
}

export interface MysteryGuestAuditCategory {
  categoryName: string;
  maxScore: number;
  achievedScore: number;
  observations: string;
}

export interface MysteryGuestAuditReport {
  id: string;
  reportNumber: string; // e.g. "AUD-MYST-2026-012"
  branchName: string;
  auditDate: string;
  auditorCode: string;
  totalScorePercent: number;
  categories: MysteryGuestAuditCategory[];
  criticalNonCompliances: string[];
  auditorRemarks: string;
}

export interface CapexDepreciationAsset {
  assetTag: string; // e.g. "EQ-LASER-ALMA-01"
  description: string;
  purchaseDate: string;
  originalCostINR: number;
  usefulLifeYears: number;
  monthlyDepreciationINR: number;
  currentBookValueINR: number;
  amcCostAnnualINR: number;
}

export const FRANCHISE_HUB_CONTRACTS: FranchiseHubContract[] = [
  {
    branchId: 'b-indiranagar',
    branchName: 'Indiranagar 100ft Flagship',
    location: '100ft Road, Indiranagar, Bengaluru',
    franchiseeOperatorName: 'Aura Luxury Sanctuaries Pvt Ltd (Company Owned)',
    agreementStartDate: '2023-01-01',
    monthlyRoyaltyPercentage: 0,
    marketingFundPercentage: 0,
    monthlyGrossTurnoverINR: 4250000,
    monthlyRoyaltyDueINR: 0,
    monthlyMarketingDueINR: 0,
    royaltySettlementStatus: 'paid_cleared',
    lastAuditScorePercent: 99.2,
  },
  {
    branchId: 'b-lavelle',
    branchName: 'Lavelle Road Sanctuary',
    location: 'Lavelle Road, Shanthala Nagar, Bengaluru',
    franchiseeOperatorName: 'Prestige Sanctuary Hospitality LLP',
    agreementStartDate: '2024-03-15',
    monthlyRoyaltyPercentage: 7.5,
    marketingFundPercentage: 2.5,
    monthlyGrossTurnoverINR: 3100000,
    monthlyRoyaltyDueINR: 232500,
    monthlyMarketingDueINR: 77500,
    royaltySettlementStatus: 'paid_cleared',
    lastAuditScorePercent: 98.0,
  },
  {
    branchId: 'b-whitefield',
    branchName: 'Whitefield Prestige Club',
    location: 'Prestige Ozone, Whitefield Main Road, Bengaluru',
    franchiseeOperatorName: 'TechVibe Wellness Partners',
    agreementStartDate: '2024-08-01',
    monthlyRoyaltyPercentage: 7.5,
    marketingFundPercentage: 2.5,
    monthlyGrossTurnoverINR: 2850000,
    monthlyRoyaltyDueINR: 213750,
    monthlyMarketingDueINR: 71250,
    royaltySettlementStatus: 'payment_pending',
    lastAuditScorePercent: 96.5,
  },
];

export const SAMPLE_MYSTERY_AUDIT: MysteryGuestAuditReport = {
  id: 'aud-01',
  reportNumber: 'AUD-MYST-2026-012',
  branchName: 'Lavelle Road Sanctuary',
  auditDate: '2026-08-28',
  auditorCode: 'AUD-INSPECTOR-07',
  totalScorePercent: 98.0,
  categories: [
    {
      categoryName: 'Portico Valet Greeting & Champagne Welcome',
      maxScore: 20,
      achievedScore: 20,
      observations: 'Warm greeting within 15 seconds, white-glove umbrella service, and chilled peach bellini served immediately.',
    },
    {
      categoryName: 'Hospital-Grade Asepsis & Autoclave Pouch Inspection',
      maxScore: 30,
      achievedScore: 30,
      observations: 'Class B vacuum indicator strip was black and verified. Pouch opened directly in guest visual field.',
    },
    {
      categoryName: 'Artistry Precision & French Balayage Tone',
      maxScore: 30,
      achievedScore: 29,
      observations: 'Seamless transition, zero scalp bleeds, flawless blowout with heat protector.',
    },
    {
      categoryName: 'Billing Transparency & GST e-Invoice Handover',
      maxScore: 20,
      achievedScore: 19,
      observations: 'Clear SAC code disclosure, immediate WhatsApp invoice dispatch.',
    },
  ],
  criticalNonCompliances: [],
  auditorRemarks: 'Exemplary standard adherence. Staff displayed perfect knowledge of Kérastase Fusio-Dose formulations.',
};

export const CAPEX_ASSETS_SAMPLE: CapexDepreciationAsset[] = [
  {
    assetTag: 'EQ-LASER-ALMA-01',
    description: 'Alma Soprano ICE Titanium Diode Laser System',
    purchaseDate: '2024-01-10',
    originalCostINR: 4800000,
    usefulLifeYears: 5,
    monthlyDepreciationINR: 80000,
    currentBookValueINR: 2240000,
    amcCostAnnualINR: 350000,
  },
  {
    assetTag: 'EQ-CHAIR-TAKARA-01',
    description: 'Takara Belmont Spa Wash Basins & Hydraulic Chairs (x6)',
    purchaseDate: '2023-11-20',
    originalCostINR: 2400000,
    usefulLifeYears: 8,
    monthlyDepreciationINR: 25000,
    currentBookValueINR: 1575000,
    amcCostAnnualINR: 120000,
  },
  {
    assetTag: 'EQ-AUTO-EURONDA-01',
    description: 'Euronda E10 Class B Vacuum Autoclave with Integrated Data Logger',
    purchaseDate: '2024-02-15',
    originalCostINR: 850000,
    usefulLifeYears: 6,
    monthlyDepreciationINR: 11800,
    currentBookValueINR: 590000,
    amcCostAnnualINR: 65000,
  },
];
