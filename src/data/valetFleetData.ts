export interface EvChargingBaySession {
  bayId: string;
  bayTag: string; // e.g. "EV-BAY-01 (ABB Terra 60kW DC Fast)"
  patronOwnerName: string;
  vehicleModel: string; // e.g. "Mercedes-Benz EQS 580 4MATIC"
  licensePlate: string; // e.g. "KA 01 MJ 7777"
  chargerConnectorType: 'CCS-2 60kW DC Fast' | 'Type-2 22kW AC European Mennekes';
  initialSocPercent: number; // e.g. 24%
  currentSocPercent: number; // e.g. 88%
  energyDeliveredKwh: number; // e.g. 58.4 kWh
  chargingPowerKw: number; // e.g. 52.1 kW
  chargingSessionCostINR: number; // Complimentary for VIP Diamond
  isComplimentaryVipPerk: boolean;
  status: 'charging_active' | 'charge_completed' | 'vehicle_unplugged_idle';
}

export interface ChauffeurPagingTicket {
  ticketId: string;
  patronName: string;
  chauffeurName: string;
  chauffeurMobileNumber: string;
  vehicleMakeModel: string;
  sanctuaryPorteCochereArrivalMinutes: number; // e.g. 10 mins
  assignedButler: string;
  pagingNotificationStatus: 'dispatched_sms' | 'chauffeur_confirmed_en_route' | 'curbside_ready';
}

export const MASTER_EV_CHARGING_BAYS: EvChargingBaySession[] = [
  {
    bayId: 'bay-01',
    bayTag: 'EV-BAY-01 (ABB Terra 60kW DC Fast)',
    patronOwnerName: 'Ananya Reddy',
    vehicleModel: 'Porsche Taycan 4S Cross Turismo',
    licensePlate: 'KA 03 NB 0001',
    chargerConnectorType: 'CCS-2 60kW DC Fast',
    initialSocPercent: 32,
    currentSocPercent: 92,
    energyDeliveredKwh: 54.2,
    chargingPowerKw: 58.4,
    chargingSessionCostINR: 0,
    isComplimentaryVipPerk: true,
    status: 'charging_active',
  },
  {
    bayId: 'bay-02',
    bayTag: 'EV-BAY-02 (Schneider EVlink 22kW AC)',
    patronOwnerName: 'Radhika Singhania',
    vehicleModel: 'BMW i7 xDrive60 M Sport',
    licensePlate: 'KA 01 MJ 9999',
    chargerConnectorType: 'Type-2 22kW AC European Mennekes',
    initialSocPercent: 45,
    currentSocPercent: 86,
    energyDeliveredKwh: 38.0,
    chargingPowerKw: 21.6,
    chargingSessionCostINR: 0,
    isComplimentaryVipPerk: true,
    status: 'charging_active',
  },
];

export const MASTER_CHAUFFEUR_PAGING: ChauffeurPagingTicket[] = [
  {
    ticketId: 'CHAUF-PAGE-01',
    patronName: 'Ananya Reddy',
    chauffeurName: 'Ramesh Gowda',
    chauffeurMobileNumber: '+91 98860 55441',
    vehicleMakeModel: 'Porsche Taycan 4S',
    sanctuaryPorteCochereArrivalMinutes: 10,
    assignedButler: 'Farooq (Senior Valet Concierge)',
    pagingNotificationStatus: 'chauffeur_confirmed_en_route',
  },
];
