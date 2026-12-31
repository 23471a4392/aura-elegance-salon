export type ShiftSwapStatus =
  | 'pending_peer_acceptance'
  | 'pending_manager_approval'
  | 'approved_and_rostered'
  | 'rejected'
  | 'cancelled';

export interface ShiftSwapRequest {
  id: string;
  requestNumber: string; // e.g. "SWP-2026-081"
  requestingStaffId: string;
  requestingStaffName: string;
  requestingStaffRole: string;
  requestingBranchName: string;
  shiftToGiveUpDate: string;
  shiftToGiveUpTime: string; // e.g. "09:00 - 18:00 (Opening Shift)"
  proposedPeerStaffId?: string;
  proposedPeerStaffName?: string;
  peerShiftDate?: string;
  peerShiftTime?: string;
  swapReason: string;
  status: ShiftSwapStatus;
  urgencyLevel: 'normal' | 'emergency_personal' | 'bridal_callout';
  managerApprovedByName?: string;
  createdAt: string;
}

export interface EmergencyReliefCallout {
  id: string;
  calloutNumber: string; // e.g. "EMG-REL-2026-012"
  targetBranchName: string;
  requiredSkillRole: 'Senior Hair Director' | 'Laser Specialist' | 'Senior Nail Artist' | 'Receptionist Concierge';
  shiftDate: string;
  shiftHours: string;
  calloutAllowanceMultiplier: number; // 1.5x standard day rate
  bonusAllowanceINR: number;
  assignedStaffName?: string;
  status: 'broadcast_active' | 'claimed' | 'fulfilled';
  notes: string;
}

export const SAMPLE_SHIFT_SWAPS: ShiftSwapRequest[] = [
  {
    id: 'swp-01',
    requestNumber: 'SWP-2026-081',
    requestingStaffId: 'u-staff-02',
    requestingStaffName: 'Kavita Nair',
    requestingStaffRole: 'Creative Hair Director',
    requestingBranchName: 'Indiranagar 100ft Flagship',
    shiftToGiveUpDate: '2026-09-06 (Sunday)',
    shiftToGiveUpTime: '09:00 - 18:00 (Peak Weekend)',
    proposedPeerStaffId: 'u-staff-05',
    proposedPeerStaffName: 'Deepak Verma',
    peerShiftDate: '2026-09-08 (Tuesday)',
    peerShiftTime: '11:00 - 20:00 (Closing Shift)',
    swapReason: 'Assigned to offsite luxury bridal wedding vanity truck in Whitefield.',
    status: 'pending_manager_approval',
    urgencyLevel: 'bridal_callout',
    createdAt: '2026-09-03T09:30:00Z',
  },
  {
    id: 'swp-02',
    requestNumber: 'SWP-2026-082',
    requestingStaffId: 'u-staff-04',
    requestingStaffName: 'Meera Sengupta',
    requestingStaffRole: 'Senior Bridal Couturier',
    requestingBranchName: 'Indiranagar 100ft Flagship',
    shiftToGiveUpDate: '2026-09-05 (Saturday)',
    shiftToGiveUpTime: '10:00 - 19:00',
    proposedPeerStaffId: 'u-staff-07',
    proposedPeerStaffName: 'Ananya Sharma',
    peerShiftDate: '2026-09-07 (Monday)',
    peerShiftTime: '09:00 - 18:00',
    swapReason: 'Family religious ceremony in Mysore.',
    status: 'approved_and_rostered',
    urgencyLevel: 'normal',
    managerApprovedByName: 'Rajesh Kumar (Operations Director)',
    createdAt: '2026-09-02T14:15:00Z',
  },
];

export const SAMPLE_EMERGENCY_CALLOUTS: EmergencyReliefCallout[] = [
  {
    id: 'emg-01',
    calloutNumber: 'EMG-REL-2026-012',
    targetBranchName: 'Lavelle Road Sanctuary',
    requiredSkillRole: 'Senior Hair Director',
    shiftDate: '2026-09-04 (Tomorrow)',
    shiftHours: '10:00 - 19:00',
    calloutAllowanceMultiplier: 1.5,
    bonusAllowanceINR: 2500,
    status: 'broadcast_active',
    notes: 'Urgent relief needed: 4 French Balayage and 2 Kérastase appointments booked. Specialist on medical sick leave.',
  },
];
