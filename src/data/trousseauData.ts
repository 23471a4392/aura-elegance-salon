export interface MonogrammedGarmentOrder {
  orderId: string;
  orderCode: string; // e.g. "MNG-ROBE-2026-04"
  clientName: string;
  garmentType: 'Mulberry Silk Bridal Kimono Robe' | 'Pure Cashmere Pashima Wrap' | 'Raw Silk Lehenga Garment Carrier';
  monogramInitials: string; // e.g. "A • R"
  embroideryThreadType: '24K Metallic Gold Bullion Wire' | 'Champagne Silk Zari' | 'Burgundy Velvet Cord';
  weddingDateFormatted: string;
  assignedArtisan: string;
  status: 'designing_stencil' | 'embroidering_frame' | 'steamed_boxed_ready';
}

export interface GarmentSteamingQueueItem {
  id: string;
  ticketNumber: string; // e.g. "STM-2026-112"
  clientBrideOrGroomName: string;
  designerLabel: string; // e.g. "Sabyasachi Mukherjee", "Manish Malhotra", "Tarun Tahiliani"
  garmentType: 'Heavy Zardozi Velvet Lehenga' | 'Raw Silk Sherwani with Stole' | 'Organza Muhurtham Saree';
  steamerMethod: 'Laurastar Pro Pulse Steam (150°C)' | 'Gentle Dry Vertical Steam';
  targetStationOrSuite: string; // e.g. "Bridal Penthouse Suite 01"
  status: 'in_queue' | 'steaming_in_progress' | 'placed_in_suite';
}

export const SAMPLE_MONOGRAM_ORDERS: MonogrammedGarmentOrder[] = [
  {
    orderId: 'mng-01',
    orderCode: 'MNG-ROBE-2026-04',
    clientName: 'Ananya Reddy',
    garmentType: 'Mulberry Silk Bridal Kimono Robe',
    monogramInitials: 'A • R',
    embroideryThreadType: '24K Metallic Gold Bullion Wire',
    weddingDateFormatted: '18th November 2026',
    assignedArtisan: 'Master Tailor Farooq Ahmed',
    status: 'embroidering_frame',
  },
  {
    orderId: 'mng-02',
    orderCode: 'MNG-WRAP-2026-05',
    clientName: 'Radhika Singhania',
    garmentType: 'Pure Cashmere Pashima Wrap',
    monogramInitials: 'R • S',
    embroideryThreadType: 'Champagne Silk Zari',
    weddingDateFormatted: '14th November 2026',
    assignedArtisan: 'Master Tailor Farooq Ahmed',
    status: 'steamed_boxed_ready',
  },
];

export const SAMPLE_STEAMING_QUEUE: GarmentSteamingQueueItem[] = [
  {
    id: 'stm-01',
    ticketNumber: 'STM-2026-112',
    clientBrideOrGroomName: 'Ananya Reddy',
    designerLabel: 'Sabyasachi Mukherjee',
    garmentType: 'Heavy Zardozi Velvet Lehenga',
    steamerMethod: 'Laurastar Pro Pulse Steam (150°C)',
    targetStationOrSuite: 'Bridal Penthouse Suite 01',
    status: 'steaming_in_progress',
  },
  {
    id: 'stm-02',
    ticketNumber: 'STM-2026-113',
    clientBrideOrGroomName: 'Vikramaditya Oberoi',
    designerLabel: 'Tarun Tahiliani',
    garmentType: 'Raw Silk Sherwani with Stole',
    steamerMethod: 'Gentle Dry Vertical Steam',
    targetStationOrSuite: 'Groom Grooming Lounge',
    status: 'in_queue',
  },
];
