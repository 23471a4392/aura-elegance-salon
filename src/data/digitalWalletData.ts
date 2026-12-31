export type MembershipMetalTier =
  | 'Silver Alabaster'
  | 'Silk Gold'
  | 'Platinum Royale'
  | 'Imperial Diamond Circle';

export interface DigitalPassMetadata {
  passSerialNumber: string; // e.g. "AURA-VIP-99401"
  holderName: string;
  metalTier: MembershipMetalTier;
  memberSinceYear: number;
  nfcUidHex: string; // e.g. "04:A2:8B:1F:90:3E"
  holographicCardGradient: string;
  pointsBalance: number;
  activePassPerks: string[];
  expirationDate: string;
  appleWalletPassTypeIdentifier: string;
}

export const SAMPLE_DIGITAL_PASSES: DigitalPassMetadata[] = [
  {
    passSerialNumber: 'AURA-VIP-99401',
    holderName: 'Ananya Reddy',
    metalTier: 'Imperial Diamond Circle',
    memberSinceYear: 2024,
    nfcUidHex: '04:A2:8B:1F:90:3E',
    holographicCardGradient: 'from-purple-950 via-stone-900 to-amber-950',
    pointsBalance: 4850,
    activePassPerks: [
      'Unlimited Complimentary Blowouts',
      '25% All-Service Privilege Discount',
      'Guaranteed Weekend Master Chair Priority',
      'Complimentary Moët & Chandon Champagne Flutes',
    ],
    expirationDate: '2027-12-31',
    appleWalletPassTypeIdentifier: 'pass.com.auraelegance.membership',
  },
  {
    passSerialNumber: 'AURA-VIP-88102',
    holderName: 'Vikramaditya Oberoi',
    metalTier: 'Platinum Royale',
    memberSinceYear: 2025,
    nfcUidHex: '04:B5:7C:2A:44:8D',
    holographicCardGradient: 'from-stone-900 via-slate-800 to-stone-950',
    pointsBalance: 2400,
    activePassPerks: [
      '15% Privilege Discount',
      'Complimentary Scalp Fusio-Dose Treatment',
      'Priority Valet Parking Access',
    ],
    expirationDate: '2026-12-31',
    appleWalletPassTypeIdentifier: 'pass.com.auraelegance.membership',
  },
];
