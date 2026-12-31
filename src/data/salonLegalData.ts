export type LegalAgreementType =
  | 'Specialist Non-Compete & Client Non-Solicitation'
  | 'Proprietary Formulation & Trade Secret Covenants'
  | 'Patient DPDP Act 2023 Clinical Photo Release'
  | 'Master Franchise Intellectual Property License';

export interface SalonLegalContract {
  contractId: string;
  contractNumber: string; // e.g. "LEG-NDA-2026-081"
  agreementType: LegalAgreementType;
  signatoryName: string;
  signatoryRole: string;
  signatoryAadhaarMasked: string; // e.g. "XXXX-XXXX-4912"
  effectiveDate: string;
  validUntilDate: string;
  nonCompeteRadiusKm: number; // 10km
  liquidatedDamagesINR: number; // ₹2,500,000
  sha256SignatureHash: string;
  complianceStatus: 'ratified_active' | 'pending_countersignature' | 'archived';
  keyCovenantsSummary: string;
}

export interface FormulationTradeSecret {
  secretId: string;
  secretCode: string; // e.g. "SEC-FORM-09"
  recipeTitle: string;
  clinicalCategory: 'Hair Chemistry' | 'Ayurvedic Tailam' | 'Aesthetic Peel';
  inventorDirectorName: string;
  accessClassification: 'Level 4 - Executive Directors Only' | 'Level 3 - Senior Artistry Board';
  registeredPatentsOrIP: string;
  formulationOverview: string;
  lastTamperAuditTimestamp: string;
}

export const MASTER_LEGAL_CONTRACTS: SalonLegalContract[] = [
  {
    contractId: 'leg-01',
    contractNumber: 'LEG-NDA-2026-081',
    agreementType: 'Specialist Non-Compete & Client Non-Solicitation',
    signatoryName: 'Kavita Nair',
    signatoryRole: 'Creative Hair Director',
    signatoryAadhaarMasked: 'XXXX-XXXX-8812',
    effectiveDate: '2024-01-01',
    validUntilDate: '2028-12-31',
    nonCompeteRadiusKm: 10,
    liquidatedDamagesINR: 2500000,
    sha256SignatureHash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    complianceStatus: 'ratified_active',
    keyCovenantsSummary: '10km geographic non-compete for 12 months post-departure. Zero solicitation of Aura VIP guestbook phone records. Complete transfer of created hair technique IP.',
  },
  {
    contractId: 'leg-02',
    contractNumber: 'LEG-NDA-2026-082',
    agreementType: 'Proprietary Formulation & Trade Secret Covenants',
    signatoryName: 'Elena Rostova',
    signatoryRole: 'Master Nail Architect',
    signatoryAadhaarMasked: 'XXXX-XXXX-3190',
    effectiveDate: '2024-03-15',
    validUntilDate: '2027-03-15',
    nonCompeteRadiusKm: 8,
    liquidatedDamagesINR: 1500000,
    sha256SignatureHash: '4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945',
    complianceStatus: 'ratified_active',
    keyCovenantsSummary: 'Exclusive ownership of Russian E-file diamond bit rotational geometries and proprietary monomer/polymer ratio formulas.',
  },
];

export const MASTER_TRADE_SECRETS: FormulationTradeSecret[] = [
  {
    secretId: 'sec-01',
    secretCode: 'SEC-FORM-09',
    recipeTitle: 'Royal Shirodhara 21-Herbal Tailam Decoction',
    clinicalCategory: 'Ayurvedic Tailam',
    inventorDirectorName: 'Vaidya Priya Sundaram',
    accessClassification: 'Level 4 - Executive Directors Only',
    registeredPatentsOrIP: 'Trade Secret #IN-TS-AYUR-2024-88',
    formulationOverview: 'Slow 72-hour earthen vessel decoction of Brahmi, Bringadi, Jatamansi, and cold-pressed sesame with 10% pure saffron stigma oil infusion.',
    lastTamperAuditTimestamp: '2026-09-02T18:00:00Z',
  },
  {
    secretId: 'sec-02',
    secretCode: 'SEC-FORM-12',
    recipeTitle: 'Platinum Balayage Low-Ammonia Clay Bleach Activator',
    clinicalCategory: 'Hair Chemistry',
    inventorDirectorName: 'Kavita Nair',
    accessClassification: 'Level 3 - Senior Artistry Board',
    registeredPatentsOrIP: 'Trade Secret #IN-TS-HAIR-2025-04',
    formulationOverview: 'Kaolin clay matrix infused with organic cold-pressed jojoba esters, eliminating thermal exothermic spikes during foil-free open-air painting.',
    lastTamperAuditTimestamp: '2026-09-03T09:30:00Z',
  },
];
