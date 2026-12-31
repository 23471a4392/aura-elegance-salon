export type CampaignChannel = 'whatsapp' | 'sms' | 'email' | 'omnichannel';
export type CampaignStatus = 'active' | 'scheduled' | 'draft' | 'completed';

export interface MarketingCampaign {
  id: string;
  code: string; // e.g. "CMP-DIWALI-2026"
  title: string;
  subtitle: string;
  targetAudience: 'VIP Diamond & Platinum' | 'At-Risk Lapsed Guests (>90 Days)' | 'Bridal Entourage Leads' | 'All Registered Patrons';
  channel: CampaignChannel;
  associatedCouponCode: string; // e.g. "DIWALI24K"
  discountOfferText: string;
  messageTemplate: string;
  startDate: string;
  endDate: string;
  status: CampaignStatus;
  metrics: {
    recipientsTargeted: number;
    messagesDelivered: number;
    openedCount: number;
    couponRedemptions: number;
    attributedRevenueINR: number;
    budgetSpendINR: number;
    roiMultiplier: number;
  };
}

export const MASTER_MARKETING_CAMPAIGNS: MarketingCampaign[] = [
  {
    id: 'cmp-001',
    code: 'CMP-DIWALI-2026',
    title: 'Diwali 24K Imperial Gold Radiance Festival',
    subtitle: 'Exclusive festive pampering package with complimentary Mogra hair mist',
    targetAudience: 'VIP Diamond & Platinum',
    channel: 'omnichannel',
    associatedCouponCode: 'DIWALI24K',
    discountOfferText: '₹2,500 Festive Credit on Luxury Packages > ₹8,000',
    messageTemplate: 'Namaste {{customer_name}}, celebrate the Festival of Lights with Aura Elegance! Enjoy ₹2,500 festive credit on our 24K Gold Cellular Facial & Hair Spa at {{branch_name}}. Use code DIWALI24K. Book your sanctuary session: https://auraelegance.com/book',
    startDate: '2026-10-15',
    endDate: '2026-11-05',
    status: 'scheduled',
    metrics: {
      recipientsTargeted: 4200,
      messagesDelivered: 4180,
      openedCount: 3650,
      couponRedemptions: 610,
      attributedRevenueINR: 3480000,
      budgetSpendINR: 42000,
      roiMultiplier: 82.8,
    },
  },
  {
    id: 'cmp-002',
    code: 'CMP-BRIDAL-GLOW-2026',
    title: 'Haute Bridal Entourage Preview & Champagne Consult',
    subtitle: 'Complimentary trial consultation for upcoming brides & bridesmaids',
    targetAudience: 'Bridal Entourage Leads',
    channel: 'whatsapp',
    associatedCouponCode: 'BRIDALGLOW',
    discountOfferText: '15% Group Privilege on 4+ Entourage Bookings',
    messageTemplate: 'Dear {{customer_name}}, planning your dream wedding? Aura Elegance invites you & your bridal party for a private champagne consultation and dermal analysis at our Indiranagar Penthouse Suite. Quote BRIDALGLOW for 15% group savings.',
    startDate: '2026-08-01',
    endDate: '2026-09-30',
    status: 'active',
    metrics: {
      recipientsTargeted: 1500,
      messagesDelivered: 1492,
      openedCount: 1380,
      couponRedemptions: 148,
      attributedRevenueINR: 2850000,
      budgetSpendINR: 18500,
      roiMultiplier: 154.0,
    },
  },
  {
    id: 'cmp-003',
    code: 'CMP-WINBACK-90D',
    title: 'We Miss Your Glow • Luxury Comeback Pampering',
    subtitle: 'Automated win-back trigger for patrons inactive over 90 days',
    targetAudience: 'At-Risk Lapsed Guests (>90 Days)',
    channel: 'sms',
    associatedCouponCode: 'COMEBACK1000',
    discountOfferText: 'Flat ₹1,000 Voucher on any Hair or Skin Service',
    messageTemplate: 'Hello {{customer_name}}, we miss seeing you at Aura Elegance {{branch_name}}! Here is an exclusive ₹1,000 indulgence credit for your next visit. Valid through this month with code COMEBACK1000.',
    startDate: '2026-07-01',
    endDate: '2026-12-31',
    status: 'active',
    metrics: {
      recipientsTargeted: 2800,
      messagesDelivered: 2750,
      openedCount: 2100,
      couponRedemptions: 430,
      attributedRevenueINR: 1650000,
      budgetSpendINR: 24000,
      roiMultiplier: 68.7,
    },
  },
];
