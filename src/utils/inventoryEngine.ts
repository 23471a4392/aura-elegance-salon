import { InventoryItemComprehensive, ProductBatchDetail, PurchaseOrderItem } from '../types/inventory';
import { ConsumableFormulaItem } from '../types/service';

export interface ConsumableUsageDeductionResult {
  serviceId: string;
  serviceName: string;
  branchId: string;
  itemsDeducted: {
    itemId: string;
    itemName: string;
    quantityDeducted: number;
    unit: string;
    remainingStock: number;
    isNowLowStock: boolean;
  }[];
  lowStockAlertsTriggered: string[];
}

export interface BatchExpiryAnalysis {
  totalBatchesTracked: number;
  expiredBatchesCount: number;
  criticalExpiring30DaysCount: number;
  warningExpiring60DaysCount: number;
  healthyBatchesCount: number;
  expiredBatches: {
    itemId: string;
    itemName: string;
    batchNumber: string;
    expiryDate: string;
    quantityRemaining: number;
    valueLossINR: number;
  }[];
  criticalBatches: {
    itemId: string;
    itemName: string;
    batchNumber: string;
    expiryDate: string;
    daysRemaining: number;
    quantityRemaining: number;
  }[];
}

/**
 * Deducts consumable items from inventory when a salon service is completed.
 */
export function deductServiceConsumables(
  inventory: InventoryItemComprehensive[],
  recipe: ConsumableFormulaItem[],
  serviceId: string,
  serviceName: string,
  branchId: string
): {
  updatedInventory: InventoryItemComprehensive[];
  deductionResult: ConsumableUsageDeductionResult;
} {
  const lowStockAlerts: string[] = [];
  const deductedItems: ConsumableUsageDeductionResult['itemsDeducted'] = [];

  const updatedInventory = inventory.map((invItem) => {
    const matchedRecipeItem = recipe.find((r) => r.inventoryItemId === invItem.id || r.itemName.toLowerCase() === invItem.name.toLowerCase());
    if (!matchedRecipeItem) return invItem;

    const qtyToDeduct = matchedRecipeItem.requiredQuantity ?? matchedRecipeItem.standardDosageGramsOrMl ?? 1;
    const newTotalStock = Math.max(0, invItem.currentStockUnits - qtyToDeduct);
    const isNowLow = newTotalStock <= invItem.minSafetyThreshold;

    // Deduct from branch allocation
    const updatedAllocations = invItem.branchStockAllocation.map((alloc) => {
      if (alloc.branchId === branchId) {
        return {
          ...alloc,
          stockCount: Math.max(0, alloc.stockCount - qtyToDeduct),
        };
      }
      return alloc;
    });

    if (isNowLow && invItem.status !== 'low_stock' && invItem.status !== 'out_of_stock') {
      lowStockAlerts.push(`Low Stock Alert: ${invItem.name} has fallen to ${newTotalStock} ${invItem.unit} (Safety Threshold: ${invItem.minSafetyThreshold})`);
    }

    deductedItems.push({
      itemId: invItem.id,
      itemName: invItem.name,
      quantityDeducted: qtyToDeduct,
      unit: invItem.unit,
      remainingStock: newTotalStock,
      isNowLowStock: isNowLow,
    });

    return {
      ...invItem,
      currentStockUnits: newTotalStock,
      status: newTotalStock === 0 ? ('out_of_stock' as const) : isNowLow ? ('low_stock' as const) : ('in_stock' as const),
      branchStockAllocation: updatedAllocations,
    };
  });

  return {
    updatedInventory,
    deductionResult: {
      serviceId,
      serviceName,
      branchId,
      itemsDeducted: deductedItems,
      lowStockAlertsTriggered: lowStockAlerts,
    },
  };
}

/**
 * Evaluates all product batches in inventory and classifies their expiration risk.
 */
export function analyzeInventoryBatchExpiry(inventory: InventoryItemComprehensive[]): BatchExpiryAnalysis {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  let totalBatches = 0;
  let expiredCount = 0;
  let criticalCount = 0;
  let warningCount = 0;
  let healthyCount = 0;

  const expiredBatches: BatchExpiryAnalysis['expiredBatches'] = [];
  const criticalBatches: BatchExpiryAnalysis['criticalBatches'] = [];

  for (const item of inventory) {
    if (!item.batches) continue;

    for (const batch of item.batches) {
      totalBatches++;
      const expiry = new Date(batch.expiryDate);
      expiry.setHours(0, 0, 0, 0);

      const diffTime = expiry.getTime() - today.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays < 0) {
        expiredCount++;
        expiredBatches.push({
          itemId: item.id,
          itemName: item.name,
          batchNumber: batch.batchNumber,
          expiryDate: batch.expiryDate,
          quantityRemaining: batch.quantityInBatch,
          valueLossINR: batch.quantityInBatch * batch.costPricePerUnitINR,
        });
      } else if (diffDays <= 30) {
        criticalCount++;
        criticalBatches.push({
          itemId: item.id,
          itemName: item.name,
          batchNumber: batch.batchNumber,
          expiryDate: batch.expiryDate,
          daysRemaining: diffDays,
          quantityRemaining: batch.quantityInBatch,
        });
      } else if (diffDays <= 60) {
        warningCount++;
      } else {
        healthyCount++;
      }
    }
  }

  return {
    totalBatchesTracked: totalBatches,
    expiredBatchesCount: expiredCount,
    criticalExpiring30DaysCount: criticalCount,
    warningExpiring60DaysCount: warningCount,
    healthyBatchesCount: healthyCount,
    expiredBatches,
    criticalBatches,
  };
}

/**
 * Automatically creates suggested purchase order line items for all items currently at or below safety threshold.
 */
export function generateAutoReorderPurchaseItems(inventory: InventoryItemComprehensive[]): PurchaseOrderItem[] {
  const reorderList: PurchaseOrderItem[] = [];

  for (const item of inventory) {
    if (item.currentStockUnits <= item.minSafetyThreshold) {
      const neededQty = Math.max(item.idealReorderQuantity, item.minSafetyThreshold * 2 - item.currentStockUnits);
      reorderList.push({
        itemId: item.id,
        itemName: item.name,
        category: item.category,
        orderedQuantity: neededQty,
        receivedQuantity: 0,
        unitCostPriceINR: item.unitCostPriceINR,
        totalCostINR: neededQty * item.unitCostPriceINR,
        hsnCode: item.hsnCode,
      });
    }
  }

  return reorderList;
}
