export type LoyaltyTierName = 'Silver Alabaster' | 'Gold Silk' | 'Platinum Royale' | 'Imperial Diamond Circle';

export interface LoyaltyTierDefinition {
  tier: LoyaltyTierName;
  annualSpendThresholdINR: number;
  pointsAccrualMultiplier: number; // e.g. 1.0x, 1.5x, 2.0x, 3.0x
  perks: string[];
  badgeColor: string;
  cardBackgroundCss: string;
}

export interface PrivilegePerkItem {
  id: string;
  perkTitle: string;
  description: string;
  tierRequired: LoyaltyTierName;
  valuationINR: number;
  isRedeemed: boolean;
  validUntil: string;
  redemptionCode: string;
}

export interface PointsTransactionRecord {
  id: string;
  date: string;
  type: 'earned' | 'redeemed' | 'bonus';
  points: number;
  description: string;
  referenceInvoiceNo?: string;
}

export const LOYALTY_TIER_DEFINITIONS: LoyaltyTierDefinition[] = [
  {
    tier: 'Silver Alabaster',
    annualSpendThresholdINR: 0,
    pointsAccrualMultiplier: 1.0,
    perks: [
      '1 Aura Coin per ₹100 spent',
      'Complimentary welcome organic herbal infusion',
      'Online appointment priority scheduling',
    ],
    badgeColor: '#78716C',
    cardBackgroundCss: 'from-stone-700 to-stone-900',
  },
  {
    tier: 'Gold Silk',
    annualSpendThresholdINR: 50000,
    pointsAccrualMultiplier: 1.5,
    perks: [
      '1.5 Aura Coins per ₹100 spent',
      'Complimentary Haute Birthday Blowout & Head Massage',
      '5% privilege discount on boutique retail products',
      '10% off seasonal festive packages',
    ],
    badgeColor: '#D4AF37',
    cardBackgroundCss: 'from-amber-700 via-amber-800 to-stone-900',
  },
  {
    tier: 'Platinum Royale',
    annualSpendThresholdINR: 150000,
    pointsAccrualMultiplier: 2.0,
    perks: [
      '2.0 Aura Coins per ₹100 spent',
      'Guaranteed Private Sanctuary Suite booking',
      'Complimentary Chilled Veuve Clicquot Champagne service',
      'Free Valet Parking at all 5 Bengaluru sanctuaries',
      '10% privilege discount on boutique retail products',
    ],
    badgeColor: '#E2E8F0',
    cardBackgroundCss: 'from-slate-600 via-slate-800 to-stone-950',
  },
  {
    tier: 'Imperial Diamond Circle',
    annualSpendThresholdINR: 300000,
    pointsAccrualMultiplier: 3.0,
    perks: [
      '3.0 Aura Coins per ₹100 spent',
      'Dedicated Creative Hair Director & Senior Couturier access',
      'Complimentary Luxury Mobile Vanity Truck call-out (Once annually)',
      'Unlimited Russian Dry Manicures (Fair usage: 2/month)',
      '15% privilege discount on all services & retail items',
      'Invitations to annual Paris Haute Coiffure preview gala',
    ],
    badgeColor: '#38BDF8',
    cardBackgroundCss: 'from-[#8C2D4A] via-[#5B1327] to-stone-950',
  },
];

export const SAMPLE_CLIENT_PERKS: PrivilegePerkItem[] = [
  {
    id: 'perk-01',
    perkTitle: 'Annual Birthday Couture Blowout & Head Massage',
    description: 'Complimentary signature styling with Kérastase caviar mask during your birthday month.',
    tierRequired: 'Gold Silk',
    valuationINR: 3500,
    isRedeemed: false,
    validUntil: '2026-11-30',
    redemptionCode: 'BDAY-BLOWOUT-2026',
  },
  {
    id: 'perk-02',
    perkTitle: 'Private Imperial Gold Sanctuary Suite Upgrade',
    description: 'Upgrade any facial or hair spa session into the private royal suite with champagne.',
    tierRequired: 'Platinum Royale',
    valuationINR: 5000,
    isRedeemed: false,
    validUntil: '2026-12-31',
    redemptionCode: 'SUITE-UPG-9912',
  },
  {
    id: 'perk-03',
    perkTitle: 'HydraFacial Eye & Lip Perk Add-On',
    description: 'Targeted roller-flex peptide infusion for delicate eye contours and plumping lip serum.',
    tierRequired: 'Gold Silk',
    valuationINR: 2800,
    isRedeemed: true,
    validUntil: '2026-08-30',
    redemptionCode: 'EYELIP-REDEEMED',
  },
];

export const SAMPLE_POINTS_HISTORY: PointsTransactionRecord[] = [
  {
    id: 'pts-01',
    date: '2026-08-15',
    type: 'earned',
    points: 1250,
    description: 'Earned on French Balayage & Kérastase Fusio-Dose',
    referenceInvoiceNo: 'INV-2026-0881',
  },
  {
    id: 'pts-02',
    date: '2026-07-20',
    type: 'redeemed',
    points: -1000,
    description: 'Redeemed ₹1,000 instant discount on Olaplex No. 3 Hair Perfector',
    referenceInvoiceNo: 'INV-2026-0712',
  },
  {
    id: 'pts-03',
    date: '2026-07-01',
    type: 'bonus',
    points: 500,
    description: 'Tier Upgrade Welcome Bonus (Promoted to Gold Silk)',
  },
];
