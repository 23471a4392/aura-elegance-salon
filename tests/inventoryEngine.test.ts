import { describe, expect, it, vi, afterEach } from 'vitest';
import {
  analyzeInventoryBatchExpiry,
  deductServiceConsumables,
  generateAutoReorderPurchaseItems,
} from '../src/utils/inventoryEngine';
import type { InventoryItemComprehensive } from '../src/types/inventory';

afterEach(() => {
  vi.useRealTimers();
});

function sampleInventory(): InventoryItemComprehensive[] {
  return [
    {
      id: 'inv-1',
      sku: 'SKU-SHP-01',
      name: 'Kerastase Shampoo',
      brand: 'Kerastase',
      type: 'backbar_consumable',
      category: 'Haircare',
      unit: 'ml',
      currentStockUnits: 120,
      minSafetyThreshold: 100,
      idealReorderQuantity: 500,
      unitCostPriceINR: 5,
      hsnCode: '3305',
      branchStockAllocation: [
        { branchId: 'br-1', branchName: 'Indiranagar', stockCount: 70 },
        { branchId: 'br-2', branchName: 'Lavelle Road', stockCount: 50 },
      ],
      batches: [
        {
          batchNumber: 'B-EXPIRED',
          mfgDate: '2024-01-01',
          expiryDate: '2026-08-01',
          quantityInBatch: 2,
          costPricePerUnitINR: 400,
          isExpired: true,
          daysUntilExpiry: -30,
        },
        {
          batchNumber: 'B-CRIT',
          mfgDate: '2025-09-01',
          expiryDate: '2026-09-20',
          quantityInBatch: 3,
          costPricePerUnitINR: 500,
          isExpired: false,
          daysUntilExpiry: 18,
        },
        {
          batchNumber: 'B-WARN',
          mfgDate: '2025-10-01',
          expiryDate: '2026-10-25',
          quantityInBatch: 4,
          costPricePerUnitINR: 500,
          isExpired: false,
          daysUntilExpiry: 53,
        },
        {
          batchNumber: 'B-OK',
          mfgDate: '2026-01-01',
          expiryDate: '2027-06-01',
          quantityInBatch: 5,
          costPricePerUnitINR: 500,
          isExpired: false,
          daysUntilExpiry: 270,
        },
      ],
      preferredVendorId: 'v-1',
      preferredVendorName: 'Loreal India',
      imageUrl: '',
      status: 'in_stock',
    },
  ];
}

describe('inventoryEngine', () => {
  it('deducts consumables, updates branch allocation, and raises low stock alert', () => {
    const { updatedInventory, deductionResult } = deductServiceConsumables(
      sampleInventory(),
      [{ inventoryItemId: 'inv-1', itemName: 'Kerastase Shampoo', requiredQuantity: 40, estimatedCostINR: 200 }],
      'srv-1',
      'Caviar Hair Spa',
      'br-1'
    );

    expect(updatedInventory[0].currentStockUnits).toBe(80);
    expect(updatedInventory[0].status).toBe('low_stock');
    expect(updatedInventory[0].branchStockAllocation[0].stockCount).toBe(30);
    expect(deductionResult.lowStockAlertsTriggered).toHaveLength(1);
    expect(deductionResult.itemsDeducted[0].isNowLowStock).toBe(true);
  });

  it('classifies expired, critical, warning, and healthy batches deterministically', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-09-02T00:00:00Z'));

    const report = analyzeInventoryBatchExpiry(sampleInventory());
    expect(report.totalBatchesTracked).toBe(4);
    expect(report.expiredBatchesCount).toBe(1);
    expect(report.expiredBatches[0].valueLossINR).toBe(800);
    expect(report.criticalExpiring30DaysCount).toBe(1);
    expect(report.warningExpiring60DaysCount).toBe(1);
    expect(report.healthyBatchesCount).toBe(1);
  });

  it('generates auto-reorder purchase items for low-stock SKUs', () => {
    const items = sampleInventory();
    items[0].currentStockUnits = 40;
    const poItems = generateAutoReorderPurchaseItems(items);
    expect(poItems).toHaveLength(1);
    expect(poItems[0].orderedQuantity).toBe(500);
    expect(poItems[0].totalCostINR).toBe(2500);
  });
});
