export type TriggerEventType =
  | 'appointment_reminder_24h'
  | 'post_chemical_peel_72h'
  | 'dormant_patron_winback_90d'
  | 'birthday_privilege_gift';

export interface AutomatedCrmTriggerRule {
  id: string;
  name: string;
  eventType: TriggerEventType;
  channel: 'WhatsApp Business API' | 'Direct SMS' | 'Push Notification';
  templateSnippet: string;
  isActive: boolean;
  totalTriggeredCount: number;
  deliverySuccessRatePercent: number;
}

export interface BroadcastCampaignBatch {
  batchId: string; // e.g. "CAMP-WA-2026-08"
  campaignTitle: string;
  targetAudience: string; // e.g. "Bridal & Pre-Bridal Patrons (142 Guests)"
  scheduledDate: string;
  channel: 'WhatsApp Business API';
  messageBody: string;
  deliveryStats: {
    sent: number;
    delivered: number;
    read: number;
    clickedBook: number;
  };
}

export const MASTER_CRM_TRIGGERS: AutomatedCrmTriggerRule[] = [
  {
    id: 'trig-remind-24h',
    name: '24-Hour Pre-Appointment Sanctuary Concierge Reminder',
    eventType: 'appointment_reminder_24h',
    channel: 'WhatsApp Business API',
    templateSnippet: 'Namaste {{customerName}}, your bespoke ritual at Aura {{branchName}} is confirmed for tomorrow at {{timeSlot}} with {{specialistName}}. Reply 1 to Confirm.',
    isActive: true,
    totalTriggeredCount: 1480,
    deliverySuccessRatePercent: 99.4,
  },
  {
    id: 'trig-peel-72h',
    name: '72-Hour Post-Medical Chemical Peel Dermal Check-In',
    eventType: 'post_chemical_peel_72h',
    channel: 'WhatsApp Business API',
    templateSnippet: 'Dr. Radhika here from Aura Aesthetics! Your skin may be micro-flaking today. Remember to apply your Ceramide Barrier Balm and Mineral SPF 50+. How is your recovery?',
    isActive: true,
    totalTriggeredCount: 320,
    deliverySuccessRatePercent: 98.8,
  },
  {
    id: 'trig-winback-90d',
    name: '90-Day Dormant VIP Circle Win-Back Exclusive Invitation',
    eventType: 'dormant_patron_winback_90d',
    channel: 'WhatsApp Business API',
    templateSnippet: 'We have missed pampering you at Aura, {{customerName}}! We have credited ₹1,500 to your wallet. Reserve your complimentary Kérastase Fusio-Dose blowout this week.',
    isActive: true,
    totalTriggeredCount: 215,
    deliverySuccessRatePercent: 97.2,
  },
];

export const SAMPLE_BROADCAST_BATCHES: BroadcastCampaignBatch[] = [
  {
    batchId: 'CAMP-WA-2026-08',
    campaignTitle: 'Diwali Royal Glow & Saffron Shirodhara Preview',
    targetAudience: 'Platinum & Imperial Diamond Members (88 Patrons)',
    scheduledDate: '2026-09-15',
    channel: 'WhatsApp Business API',
    messageBody: '✨ Royal Festive Radiance Awaits! Experience our limited-edition Kashmiri Saffron Shirodhara & 24K Gold Collagen Facial before Muhurtham dates fill up.',
    deliveryStats: {
      sent: 88,
      delivered: 87,
      read: 84,
      clickedBook: 29,
    },
  },
];
