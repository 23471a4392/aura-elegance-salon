export interface SalonEquipmentDevice {
  id: string;
  serialNumber: string;
  name: string;
  category: 'Laser Medical Device' | 'Clinical Facial System' | 'Sterilization CSSD' | 'Salon Styling Furniture' | 'Styling Hardware';
  model: string;
  manufacturer: string;
  branchId: string;
  branchName: string;
  installedSuiteOrZone: string;
  purchaseDate: string;
  purchaseCostINR: number;
  warrantyExpiryDate: string;
  amcContractStatus: 'active' | 'expiring_soon' | 'expired' | 'none';
  amcVendorName: string;
  amcVendorPhone: string;
  lastCalibrationDate: string;
  nextCalibrationDueDate: string;
  totalOperatingHoursOrPulses: number;
  maxRecommendedPulsesBeforeService?: number;
  status: 'operational' | 'maintenance_due' | 'under_repair' | 'quarantined';
  serviceHistory: {
    serviceDate: string;
    serviceType: 'Routine Calibration' | 'Preventative AMC Check' | 'Emergency Repair' | 'Optic Replacement';
    technicianName: string;
    notes: string;
    costINR: number;
  }[];
}

export const SALON_EQUIPMENT_DATA: SalonEquipmentDevice[] = [
  {
    id: 'eq-alma-soprano-01',
    serialNumber: 'ALM-SOP-2024-881',
    name: 'Alma Soprano ICE Platinum Laser Hair Reduction Device',
    category: 'Laser Medical Device',
    model: 'Soprano ICE Platinum (Trio 755/810/1064nm)',
    manufacturer: 'Alma Lasers Ltd. (Israel / India)',
    branchId: 'branch-blr-indiranagar',
    branchName: 'Indiranagar 100ft Flagship',
    installedSuiteOrZone: 'Private Laser Aesthetic Suite #1',
    purchaseDate: '2024-03-15',
    purchaseCostINR: 3850000,
    warrantyExpiryDate: '2027-03-14',
    amcContractStatus: 'active',
    amcVendorName: 'Alma Lasers India Clinical Support',
    amcVendorPhone: '+91 11 4988 7700',
    lastCalibrationDate: '2026-06-10',
    nextCalibrationDueDate: '2026-12-10',
    totalOperatingHoursOrPulses: 1420500,
    maxRecommendedPulsesBeforeService: 2000000,
    status: 'operational',
    serviceHistory: [
      {
        serviceDate: '2026-06-10',
        serviceType: 'Routine Calibration',
        technicianName: 'Sanjay Deshmukh (Alma Field Engineer)',
        notes: 'Calibrated diode optical fluence output. Replaced chiller deionized filter cartridge.',
        costINR: 24500,
      },
    ],
  },
  {
    id: 'eq-hydrafacial-01',
    serialNumber: 'HF-ELT-2023-412',
    name: 'HydraFacial Elite MD Clinical Aesthetic Machine',
    category: 'Clinical Facial System',
    model: 'Elite MD with Lymphatic Drainage & LED Light Pods',
    manufacturer: 'The HydraFacial Company (Long Beach, CA, USA)',
    branchId: 'branch-blr-indiranagar',
    branchName: 'Indiranagar 100ft Flagship',
    installedSuiteOrZone: 'Dermal Aesthetic Suite #2',
    purchaseDate: '2023-08-20',
    purchaseCostINR: 2200000,
    warrantyExpiryDate: '2026-08-19',
    amcContractStatus: 'active',
    amcVendorName: 'HydraFacial India Distribution / Unilever',
    amcVendorPhone: '+91 80 4667 8000',
    lastCalibrationDate: '2026-07-15',
    nextCalibrationDueDate: '2026-10-15',
    totalOperatingHoursOrPulses: 890,
    status: 'operational',
    serviceHistory: [
      {
        serviceDate: '2026-07-15',
        serviceType: 'Preventative AMC Check',
        technicianName: 'Rajesh K. (Authorized Technician)',
        notes: 'Vacuum tubing chemical flush and sensor pressure test passed at level 22.',
        costINR: 15000,
      },
    ],
  },
  {
    id: 'eq-euronda-autoclave-01',
    serialNumber: 'EUR-AUT-2022-901',
    name: 'Euronda E10 Class B Vacuum Sterilization Autoclave',
    category: 'Sterilization CSSD',
    model: 'E10 24L Medical Steam Autoclave',
    manufacturer: 'Euronda S.p.A. (Vicenza, Italy)',
    branchId: 'branch-blr-indiranagar',
    branchName: 'Indiranagar 100ft Flagship',
    installedSuiteOrZone: 'Central Sterile Supply Room (CSSD)',
    purchaseDate: '2022-11-10',
    purchaseCostINR: 480000,
    warrantyExpiryDate: '2025-11-09',
    amcContractStatus: 'active',
    amcVendorName: 'BioShield Healthcare Instruments',
    amcVendorPhone: '+91 80 2344 1900',
    lastCalibrationDate: '2026-05-20',
    nextCalibrationDueDate: '2026-11-20',
    totalOperatingHoursOrPulses: 1240,
    status: 'operational',
    serviceHistory: [
      {
        serviceDate: '2026-05-20',
        serviceType: 'Preventative AMC Check',
        technicianName: 'Gopal Nair',
        notes: 'Chamber gasket seal replaced. Pressure transducer calibrated at 2.16 bar.',
        costINR: 8500,
      },
    ],
  },
  {
    id: 'eq-takara-belmont-01',
    serialNumber: 'TB-CEL-2023-108',
    name: 'Takara Belmont Celes Hydraulic Salon Styling Chairs (Bank of 8)',
    category: 'Salon Styling Furniture',
    model: 'Celes SP-900 Motorized Hydraulic Recline',
    manufacturer: 'Takara Belmont Corporation (Osaka, Japan)',
    branchId: 'branch-blr-indiranagar',
    branchName: 'Indiranagar 100ft Flagship',
    installedSuiteOrZone: 'Main Hair Styling Floor (Stations 1-8)',
    purchaseDate: '2023-01-15',
    purchaseCostINR: 1450000,
    warrantyExpiryDate: '2028-01-14',
    amcContractStatus: 'active',
    amcVendorName: 'Takara Belmont India Sales & Service',
    amcVendorPhone: '+91 22 2835 9100',
    lastCalibrationDate: '2026-03-10',
    nextCalibrationDueDate: '2027-03-10',
    totalOperatingHoursOrPulses: 3200,
    status: 'operational',
    serviceHistory: [],
  },
];
