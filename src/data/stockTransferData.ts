export type StockTransferStatus =
  | 'draft'
  | 'approved_for_dispatch'
  | 'in_transit'
  | 'received_with_variance'
  | 'fully_verified_and_stocked'
  | 'cancelled';

export interface StockTransferItem {
  sku: string;
  itemName: string;
  category: string;
  batchNumber: string;
  quantityRequested: number;
  quantityDispatched: number;
  quantityReceived?: number;
  unit: string;
  unitCostINR: number;
  totalCostINR: number;
  varianceNotes?: string;
}

export interface InterBranchStockTransfer {
  id: string;
  transferNumber: string; // e.g. "TRF-2026-BLR-041"
  sourceBranchId: string;
  sourceBranchName: string;
  destinationBranchId: string;
  destinationBranchName: string;
  requestedByStaffName: string;
  authorizedByManagerName: string;
  dispatchDate: string;
  expectedArrivalDate: string;
  actualReceivedDate?: string;
  transitVehicleNumber: string; // e.g. "KA-04-MB-8812 (Salon Courier Van)"
  driverName: string;
  driverPhone: string;
  gatePassNumber: string; // "GP-2026-9921"
  items: StockTransferItem[];
  totalUnitsDispatched: number;
  totalTransferValueINR: number;
  status: StockTransferStatus;
  transitTrackingNotes?: string;
}

export const SAMPLE_STOCK_TRANSFERS: InterBranchStockTransfer[] = [
  {
    id: 'trf-001',
    transferNumber: 'TRF-2026-BLR-041',
    sourceBranchId: 'branch-blr-indiranagar',
    sourceBranchName: 'Indiranagar 100ft Flagship (Central Hub)',
    destinationBranchId: 'branch-blr-sadashivanagar',
    destinationBranchName: 'Sadashivanagar Elite Sanctuary',
    requestedByStaffName: 'Ananya Deshmukh (Concierge)',
    authorizedByManagerName: 'Rajesh Kumar (Operations Manager)',
    dispatchDate: '2026-09-02',
    expectedArrivalDate: '2026-09-02',
    actualReceivedDate: '2026-09-02',
    transitVehicleNumber: 'KA-03-MM-1420 (Aura Logistics Van)',
    driverName: 'Ramesh Gowda',
    driverPhone: '+91 98451 22910',
    gatePassNumber: 'GP-2026-0814',
    items: [
      {
        sku: 'SKU-KER-MASQ-500',
        itemName: 'Kérastase Chronologiste Masque 500ml (Backbar)',
        category: 'hair_spa',
        batchNumber: 'LOT-KCH-8814',
        quantityRequested: 4,
        quantityDispatched: 4,
        quantityReceived: 4,
        unit: 'jars',
        unitCostINR: 6200,
        totalCostINR: 24800,
      },
      {
        sku: 'SKU-OLA-BOND-525',
        itemName: 'Olaplex No. 1 Bond Multiplier 525ml',
        category: 'hair_colouring',
        batchNumber: 'LOT-OLP-9912',
        quantityRequested: 2,
        quantityDispatched: 2,
        quantityReceived: 2,
        unit: 'bottles',
        unitCostINR: 9800,
        totalCostINR: 19600,
      },
      {
        sku: 'SKU-DISP-KIMONO',
        itemName: 'Disposable Satin Luxury Guest Kimonos (50pk)',
        category: 'disposable_supply',
        batchNumber: 'LOT-KIM-2026A',
        quantityRequested: 3,
        quantityDispatched: 3,
        quantityReceived: 3,
        unit: 'packs',
        unitCostINR: 1500,
        totalCostINR: 4500,
      },
    ],
    totalUnitsDispatched: 9,
    totalTransferValueINR: 48900,
    status: 'fully_verified_and_stocked',
    transitTrackingNotes: 'Delivered at 03:30 PM. All batch seals inspected and intact.',
  },
  {
    id: 'trf-002',
    transferNumber: 'TRF-2026-BLR-042',
    sourceBranchId: 'branch-blr-indiranagar',
    sourceBranchName: 'Indiranagar 100ft Flagship (Central Hub)',
    destinationBranchId: 'branch-blr-lavelle',
    destinationBranchName: 'Lavelle Road Sanctuary',
    requestedByStaffName: 'Priya Sundaram (Reception Lead)',
    authorizedByManagerName: 'Rajesh Kumar (Operations Manager)',
    dispatchDate: '2026-09-03',
    expectedArrivalDate: '2026-09-03',
    transitVehicleNumber: 'KA-04-MB-8812 (Dedicated Express Courier)',
    driverName: 'Suresh Kumar',
    driverPhone: '+91 97410 44321',
    gatePassNumber: 'GP-2026-0815',
    items: [
      {
        sku: 'SKU-HYDRA-SERUM-MD',
        itemName: 'HydraFacial MD Antiox-6 Booster Vials (10pk)',
        category: 'facial',
        batchNumber: 'LOT-HF-2026-91',
        quantityRequested: 5,
        quantityDispatched: 5,
        unit: 'boxes',
        unitCostINR: 8500,
        totalCostINR: 42500,
      },
      {
        sku: 'SKU-LAS-GEL-5L',
        itemName: 'Medical Ultrasound Coupling Gel 5L Canister',
        category: 'laser',
        batchNumber: 'LOT-LASGEL-4100',
        quantityRequested: 2,
        quantityDispatched: 2,
        unit: 'canisters',
        unitCostINR: 950,
        totalCostINR: 1900,
      },
    ],
    totalUnitsDispatched: 7,
    totalTransferValueINR: 44400,
    status: 'in_transit',
    transitTrackingNotes: 'Dispatched at 11:15 AM from Indiranagar loading bay. En-route via Richmond Road.',
  },
];
