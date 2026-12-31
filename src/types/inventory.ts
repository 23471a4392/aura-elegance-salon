export type InventoryItemType = 'retail_product' | 'backbar_consumable' | 'disposable_supply' | 'salon_equipment';

export interface ProductBatchDetail {
  batchNumber: string; // e.g. "BAT-2026-04A"
  mfgDate: string;     // YYYY-MM-DD
  expiryDate: string;  // YYYY-MM-DD
  quantityInBatch: number;
  costPricePerUnitINR: number;
  isExpired: boolean;
  daysUntilExpiry: number;
}

export interface SupplierVendorProfile {
  id: string;
  vendorCode: string; // "VEN-LOREAL-01"
  companyName: string;
  contactPerson: string;
  phone: string;
  email: string;
  gstin: string;
  address: string;
  suppliedCategories: string[];
  paymentTermsDays: number; // e.g. 30 days
  rating: number;
  isActive: boolean;
}

export interface PurchaseOrderItem {
  itemId: string;
  itemName: string;
  category: string;
  orderedQuantity: number;
  receivedQuantity: number;
  unitCostPriceINR: number;
  totalCostINR: number;
  hsnCode: string;
}

export interface PurchaseOrderDetailed {
  id: string;
  poNumber: string; // "PO-2026-BLR-011"
  branchId: string;
  branchName: string;
  vendorId: string;
  vendorName: string;
  orderDate: string;
  expectedDeliveryDate: string;
  receivedDate?: string;
  status: 'draft' | 'submitted_to_vendor' | 'in_transit' | 'partially_received' | 'fully_received' | 'cancelled';
  items: PurchaseOrderItem[];
  subtotalCostINR: number;
  gstAmountINR: number;
  grandTotalCostINR: number;
  notes?: string;
  placedByManagerName: string;
}

export interface InventoryItemComprehensive {
  id: string;
  sku: string; // e.g. "SKU-KER-MASK-500"
  name: string;
  brand: string;
  type: InventoryItemType;
  category: string;
  unit: 'ml' | 'gm' | 'bottles' | 'tubes' | 'packs' | 'units' | 'strips';
  currentStockUnits: number;
  minSafetyThreshold: number;
  idealReorderQuantity: number;
  unitCostPriceINR: number;
  retailPriceINR?: number; // for retail products
  discountPercentage?: number;
  hsnCode: string; // "3304" for cosmetics
  branchStockAllocation: {
    branchId: string;
    branchName: string;
    stockCount: number;
  }[];
  batches: ProductBatchDetail[];
  preferredVendorId: string;
  preferredVendorName: string;
  imageUrl: string;
  status: 'in_stock' | 'low_stock' | 'out_of_stock';
  lastRestockedDate?: string;
  consumptionPerServiceEstimate?: {
    serviceId: string;
    serviceName: string;
    quantityUsed: number;
  }[];
}

export interface InventoryBatchRecord {
  batchNumber: string;
  manufacturingDate?: string;
  mfgDate?: string;
  expiryDate: string;
  receivedQuantity?: number;
  remainingQuantity?: number;
  quantityInBatch?: number;
  costPricePerUnitINR: number;
  isExpired: boolean;
  daysUntilExpiry?: number;
}

export interface InventoryItemDetailed {
  id: string;
  sku: string;
  name: string;
  category: string;
  itemType: InventoryItemType;
  brand: string;
  unitOfMeasure?: string;
  unit?: string;
  quantityPerContainer?: number;
  costPricePerUnitINR: number;
  retailPriceINR?: number;
  reorderLevelThreshold: number;
  optimalStockQuantity: number;
  hsnCode: string;
  gstRatePercentage: number;
  storageLocation?: string;
  supplierId?: string;
  supplierName?: string;
  batches: (ProductBatchDetail | InventoryBatchRecord)[];
  totalUnitsInStock: number;
  isLowStockAlert?: boolean;
  isActive?: boolean;
}

export type ExpiryRiskCategory = 'critical_30_days' | 'moderate_60_days' | 'safe_90_plus_days' | 'expired' | 'approaching_60_days' | string;

export interface BatchExpiryTrackRecord {
  id?: string;
  batchNumber: string;
  itemId?: string;
  itemName: string;
  category?: string;
  expiryDate: string;
  daysRemaining?: number;
  daysUntilExpiry?: number;
  quantityInStock?: number;
  currentQuantityRemaining?: number;
  unitOfMeasure?: string;
  unitCostPriceINR?: number;
  riskLevel?: ExpiryRiskCategory;
  riskCategory?: string;
  actionRecommended?: string;
}
