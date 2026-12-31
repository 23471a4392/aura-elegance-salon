export interface ClientDigitalLocker {
  lockerNumber: string; // e.g. "LCK-01", "LCK-02"
  suiteSection: 'Ground Floor Salon' | 'Bridal Penthouse' | 'Spa Sanctuary';
  isOccupied: boolean;
  assignedCustomerId?: string;
  assignedCustomerName?: string;
  digitalOtpPin?: string;
  occupiedSinceTimestamp?: string;
  containsJewelleryDeposit: boolean;
}

export interface JewelleryDepositRecord {
  id: string;
  receiptNumber: string; // e.g. "JWL-VAULT-2026-021"
  customerId: string;
  customerName: string;
  lockerNumber: string;
  itemDescriptions: string[]; // e.g. ["22K Gold Temple Necklace", "Uncut Polki Diamond Choker", "Solitaire Ring"]
  estimatedInsuranceValueINR: number;
  dualWitnessStaff1: string;
  dualWitnessStaff2: string;
  depositedAt: string;
  retrievedAt?: string;
  status: 'safely_vaulted' | 'retrieved_by_patron';
}

export interface ValetVehicleRecord {
  id: string;
  tokenNumber: string; // e.g. "VLT-042"
  patronName: string;
  vehicleMakeModel: string; // e.g. "Mercedes-Benz S-Class (White)"
  licensePlate: string; // e.g. "KA 01 MJ 7777"
  parkingBay: string; // e.g. "VIP Bay A-02 (EV Fast Charger Active)"
  valetAttendantName: string;
  parkedAt: string;
  isEvChargingRequested: boolean;
  status: 'parked' | 'requested_for_departure' | 'delivered';
}

export const MASTER_LOCKERS: ClientDigitalLocker[] = [
  {
    lockerNumber: 'LCK-01',
    suiteSection: 'Ground Floor Salon',
    isOccupied: true,
    assignedCustomerId: 'cust-01',
    assignedCustomerName: 'Ananya Reddy',
    digitalOtpPin: '4921',
    occupiedSinceTimestamp: '2026-09-03T10:15:00Z',
    containsJewelleryDeposit: true,
  },
  {
    lockerNumber: 'LCK-02',
    suiteSection: 'Ground Floor Salon',
    isOccupied: false,
    containsJewelleryDeposit: false,
  },
  {
    lockerNumber: 'LCK-03',
    suiteSection: 'Spa Sanctuary',
    isOccupied: true,
    assignedCustomerId: 'cust-03',
    assignedCustomerName: 'Meera Kapoor',
    digitalOtpPin: '8114',
    occupiedSinceTimestamp: '2026-09-03T11:00:00Z',
    containsJewelleryDeposit: false,
  },
  {
    lockerNumber: 'LCK-04',
    suiteSection: 'Bridal Penthouse',
    isOccupied: true,
    assignedCustomerId: 'cust-05',
    assignedCustomerName: 'Deepika Rao (Bridal)',
    digitalOtpPin: '9902',
    occupiedSinceTimestamp: '2026-09-03T08:30:00Z',
    containsJewelleryDeposit: true,
  },
];

export const SAMPLE_JEWELLERY_DEPOSITS: JewelleryDepositRecord[] = [
  {
    id: 'jwl-01',
    receiptNumber: 'JWL-VAULT-2026-021',
    customerId: 'cust-01',
    customerName: 'Ananya Reddy',
    lockerNumber: 'LCK-01',
    itemDescriptions: [
      '22K Gold Polki Choker with Emerald Droplets',
      'Platinum Solitaire Engagement Ring (1.8 Carat)',
      'Cartier Panthère Gold Bangle',
    ],
    estimatedInsuranceValueINR: 1250000,
    dualWitnessStaff1: 'Pooja Sharma (Lead Concierge)',
    dualWitnessStaff2: 'Rajesh Kumar (Operations Director)',
    depositedAt: '2026-09-03T10:20:00Z',
    status: 'safely_vaulted',
  },
];

export const SAMPLE_VALET_VEHICLES: ValetVehicleRecord[] = [
  {
    id: 'vlt-01',
    tokenNumber: 'VLT-042',
    patronName: 'Ananya Reddy',
    vehicleMakeModel: 'Porsche Macan GTS (Carmine Red)',
    licensePlate: 'KA 03 MQ 9999',
    parkingBay: 'VIP Bay A-01 (60kW EV Fast Charger Active)',
    valetAttendantName: 'Ganesh Murthy',
    parkedAt: '2026-09-03T10:10:00Z',
    isEvChargingRequested: true,
    status: 'parked',
  },
  {
    id: 'vlt-02',
    tokenNumber: 'VLT-043',
    patronName: 'Vikramaditya Oberoi',
    vehicleMakeModel: 'Range Rover Autobiography (Santorini Black)',
    licensePlate: 'KA 01 NB 0001',
    parkingBay: 'VIP Bay A-02',
    valetAttendantName: 'Ganesh Murthy',
    parkedAt: '2026-09-03T10:45:00Z',
    isEvChargingRequested: false,
    status: 'parked',
  },
];
