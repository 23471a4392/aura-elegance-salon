export interface BrandDistributionPartner {
  partnerId: string;
  brandName: string; // e.g. "Kérastase Paris", "L'Oréal Professionnel", "Dyson Pro", "Balmain Paris"
  originCountry: string;
  partnershipTier: 'Global Flagship Partner' | 'Exclusive Retail Consignment' | 'Technology Showcase';
  annualPurchaseCommitmentINR: number;
  currentYtdPurchasesINR: number;
  rebateKickbackPercent: number; // e.g. 12%
  assignedKeyAccountManager: string;
  contractRenewalDate: string;
  exclusivePerks: string[];
}

export interface ConsignmentDispatchBatch {
  orderId: string;
  orderCode: string; // e.g. "CNS-KER-2026-88"
  brandName: string;
  destinedBranch: string;
  itemizedSkus: {
    productName: string;
    unitsShipped: number;
    unitInvoiceCostINR: number;
  }[];
  totalInvoiceINR: number;
  dispatchedVia: string; // e.g. "Bluedart Air Express (Temp Controlled 20°C)"
  dispatchStatus: 'en_route' | 'delivered_verified';
}

export const MASTER_BRAND_PARTNERS: BrandDistributionPartner[] = [
  {
    partnerId: 'brand-kerastase',
    brandName: 'Kérastase Paris (L\'Oréal Luxury Division)',
    originCountry: 'France',
    partnershipTier: 'Global Flagship Partner',
    annualPurchaseCommitmentINR: 18000000,
    currentYtdPurchasesINR: 11450000,
    rebateKickbackPercent: 14.5,
    assignedKeyAccountManager: 'Mathieu Laurent (National Luxury Lead)',
    contractRenewalDate: '2027-12-31',
    exclusivePerks: [
      'Complimentary Backbar Fusio-Dose Boosters (150 vials/mo)',
      'Direct Paris Masterclass Invitations for Creative Directors',
      'Exclusive Launch Priority for Chronologiste Serum Pearls',
    ],
  },
  {
    partnerId: 'brand-dyson',
    brandName: 'Dyson Professional Hair Care',
    originCountry: 'United Kingdom',
    partnershipTier: 'Technology Showcase',
    annualPurchaseCommitmentINR: 6500000,
    currentYtdPurchasesINR: 4200000,
    rebateKickbackPercent: 10.0,
    assignedKeyAccountManager: 'Sunil Rao (Enterprise Tech Director)',
    contractRenewalDate: '2026-11-30',
    exclusivePerks: [
      'Free Annual Motor Replacement for Dyson Supersonic Pro Dryers',
      'Co-Branded Salon Mirror Decals & Video Displays',
    ],
  },
];

export const SAMPLE_CONSIGNMENT_DISPATCHES: ConsignmentDispatchBatch[] = [
  {
    orderId: 'cns-01',
    orderCode: 'CNS-KER-2026-88',
    brandName: 'Kérastase Paris',
    destinedBranch: 'Indiranagar 100ft Flagship',
    itemizedSkus: [
      {
        productName: 'Kérastase Fusio-Dose Concentré Nutritive (10x12ml)',
        unitsShipped: 40,
        unitInvoiceCostINR: 4200,
      },
      {
        productName: 'Chronologiste Masque Régénérant 500ml Salon Backbar',
        unitsShipped: 25,
        unitInvoiceCostINR: 6500,
      },
    ],
    totalInvoiceINR: 330500,
    dispatchedVia: 'Bluedart Air Express (Temp Controlled 20°C)',
    dispatchStatus: 'en_route',
  },
];
