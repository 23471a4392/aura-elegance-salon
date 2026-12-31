export interface MobileVanityTruck {
  vehicleId: string;
  vanityCode: string; // e.g. "VANITY-MERCEDES-01"
  modelName: string; // e.g. "Mercedes-Benz Sprinter Executive Custom Lounge"
  licensePlate: string;
  currentLocationGPS: string;
  homeSanctuaryBase: string;
  onboardAmenities: string[];
  freshWaterTankLiters: number;
  silentGeneratorRunHours: number;
  status: 'available_at_base' | 'dispatched_on_location' | 'outstation_wedding_trip' | 'maintenance';
}

export interface DestinationWeddingContract {
  id: string;
  contractNumber: string; // e.g. "WED-OUT-2026-003"
  clientBrideName: string;
  destinationLocation: string; // e.g. "The Leela Palace, Udaipur, Rajasthan"
  datesRange: string; // e.g. "Nov 12 - Nov 16, 2026 (4 Days)"
  assignedLeadStylistName: string;
  artistTeamCount: number;
  assignedVanityTruckCode?: string;
  contractPackageTotalINR: number;
  advanceDepositPaidINR: number;
  dispatchStatus: 'scheduled' | 'team_en_route' | 'on_location_active' | 'completed';
}

export const MASTER_VANITY_FLEET: MobileVanityTruck[] = [
  {
    vehicleId: 'van-01',
    vanityCode: 'VANITY-SPRINTER-01',
    modelName: 'Mercedes-Benz Sprinter 319 CDI Haute Lounge',
    licensePlate: 'KA 01 MF 1001',
    currentLocationGPS: 'Indiranagar Sanctuary Base (Ready)',
    homeSanctuaryBase: 'Indiranagar 100ft Flagship',
    onboardAmenities: [
      '2x Takara Belmont Hydraulic Chairs',
      'Built-In Heated Shampoo Wash Basin',
      'Dyson Supersonic Pro Hair Drying Suite',
      'Mini Champagne Fridge & Espresso Bar',
      'Class B Portable Autoclave Sterilizer',
    ],
    freshWaterTankLiters: 180,
    silentGeneratorRunHours: 340,
    status: 'available_at_base',
  },
  {
    vehicleId: 'van-02',
    vanityCode: 'VANITY-SPRINTER-02',
    modelName: 'Mercedes-Benz Sprinter 319 CDI Bridal Penthouse On Wheels',
    licensePlate: 'KA 03 MF 8800',
    currentLocationGPS: 'En Route: Whitefield Prestige Golfshire',
    homeSanctuaryBase: 'Lavelle Road Sanctuary',
    onboardAmenities: [
      'Full Bridal Dressing Mirror with 5500K True-CRI 98 Halo Lighting',
      'Silk Robe Wardrobe Steamer & Jewelry Safe',
      'Olaplex & Kérastase Mobile Backbar',
    ],
    freshWaterTankLiters: 150,
    silentGeneratorRunHours: 512,
    status: 'dispatched_on_location',
  },
];

export const SAMPLE_DESTINATION_WEDDINGS: DestinationWeddingContract[] = [
  {
    id: 'wed-01',
    contractNumber: 'WED-OUT-2026-003',
    clientBrideName: 'Radhika Singhania',
    destinationLocation: 'The Leela Palace, Udaipur (Lake Pichola)',
    datesRange: 'Nov 12 - Nov 16, 2026 (4 Days)',
    assignedLeadStylistName: 'Kavita Nair (Creative Hair Director)',
    artistTeamCount: 6,
    assignedVanityTruckCode: 'VANITY-SPRINTER-01',
    contractPackageTotalINR: 1450000,
    advanceDepositPaidINR: 725000,
    dispatchStatus: 'scheduled',
  },
  {
    id: 'wed-02',
    contractNumber: 'WED-OUT-2026-004',
    clientBrideName: 'Aishwarya Mansingh',
    destinationLocation: 'Taj Falaknuma Palace, Hyderabad',
    datesRange: 'Oct 04 - Oct 07, 2026 (3 Days)',
    assignedLeadStylistName: 'Meera Sengupta (Senior Bridal Couturier)',
    artistTeamCount: 4,
    contractPackageTotalINR: 980000,
    advanceDepositPaidINR: 490000,
    dispatchStatus: 'scheduled',
  },
];
