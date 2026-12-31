export interface InboundCallLog {
  callId: string;
  callerPhoneNumber: string;
  callerPatronName: string;
  vipTier: 'Imperial Diamond Circle' | 'Platinum Royale' | 'Guest Inquirer';
  receivedAt: string;
  durationSeconds: number;
  routedDepartment: 'Haute Bridal Concierge' | 'Alma Laser Aesthetics' | 'Front Desk Terminal' | 'Ayurvedic Spa';
  callerIntentDetected: string;
  callDisposition: 'booked_appointment' | 'inquiry_answered' | 'transferred_to_human' | 'missed_whatsapp_sent';
  automatedTranscriptSnippet: string;
}

export interface VoiceIvrMenuNode {
  dtmfKey: string; // "1", "2", "3", "0"
  departmentName: string;
  voiceAudioPromptText: string;
  assignedSpecialistTeam: string;
}

export const MASTER_IVR_NODES: VoiceIvrMenuNode[] = [
  {
    dtmfKey: '1',
    departmentName: 'Haute Bridal Concierge & Mobile Vanity Dispatch',
    voiceAudioPromptText: 'To reserve an imperial bridal consultation, trial session, or outstation palace wedding dispatch, press 1.',
    assignedSpecialistTeam: 'Bridal Atelier Senior Directors',
  },
  {
    dtmfKey: '2',
    departmentName: 'Alma Soprano Laser & Medical Dermatology Clinic',
    voiceAudioPromptText: 'For Alma Soprano laser hair reduction, medical chemical peels, or HydraFacial MD appointments, press 2.',
    assignedSpecialistTeam: 'Aesthetic Medical Dermatologists',
  },
  {
    dtmfKey: '3',
    departmentName: 'Ayurvedic Panchakarma & Shirodhara Spa Sanctuary',
    voiceAudioPromptText: 'To experience authentic Kerala Shirodhara, volcanic stone chakra therapy, or Turkish hammam rituals, press 3.',
    assignedSpecialistTeam: 'Ayurvedic Spa Therapists',
  },
  {
    dtmfKey: '0',
    departmentName: 'Live Human Sanctuary Concierge Desk',
    voiceAudioPromptText: 'To speak directly with our senior front desk concierge at our Indiranagar Flagship, press 0.',
    assignedSpecialistTeam: 'Pooja Varma & Front Desk Team',
  },
];

export const SAMPLE_INBOUND_CALLS: InboundCallLog[] = [
  {
    callId: 'call-01',
    callerPhoneNumber: '+91 98450 12345',
    callerPatronName: 'Ananya Reddy',
    vipTier: 'Imperial Diamond Circle',
    receivedAt: '2026-09-03T11:20:00Z',
    durationSeconds: 145,
    routedDepartment: 'Front Desk Terminal',
    callerIntentDetected: 'Weekend Balayage Touch-Up Confirmation',
    callDisposition: 'booked_appointment',
    automatedTranscriptSnippet: 'Patron requested confirmation for Saturday 3:00 PM French Balayage with Kavita Nair. Automatically matched VIP record and verified chair assignment.',
  },
  {
    callId: 'call-02',
    callerPhoneNumber: '+91 97312 99887',
    callerPatronName: 'Radhika Singhania',
    vipTier: 'Imperial Diamond Circle',
    receivedAt: '2026-09-03T10:15:00Z',
    durationSeconds: 210,
    routedDepartment: 'Haute Bridal Concierge',
    callerIntentDetected: 'Udaipur Destination Wedding Sprinter Van Inquiry',
    callDisposition: 'transferred_to_human',
    automatedTranscriptSnippet: 'Inquired about dispatching Mobile Sprinter Vanity Van #01 to Lake Pichola for Nov 12th. Transferred directly to Senior Bridal Director.',
  },
];
