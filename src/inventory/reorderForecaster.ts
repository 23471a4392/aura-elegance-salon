import type { InventoryItemDetailed } from '../types/inventory';

export interface ReorderRecommendation {
  itemId: string;
  sku: string;
  name: string;
  currentStock: number;
  reorderThreshold: number;
  suggestedOrderUnits: number;
  estimatedOrderValueINR: number;
  urgency: 'critical' | 'reorder' | 'healthy';
}

export function forecastBackbarReorders(items: InventoryItemDetailed[]): ReorderRecommendation[] {
  const recommendations: ReorderRecommendation[] = [];

  for (const item of items) {
    const stock = Math.max(0, item.totalUnitsInStock ?? 0);
    const threshold = Math.max(0, item.reorderLevelThreshold);
    const optimal = Math.max(threshold, item.optimalStockQuantity);

    let urgency: ReorderRecommendation['urgency'] = 'healthy';
    if (stock <= threshold * 0.5) {
      urgency = 'critical';
    } else if (stock <= threshold) {
      urgency = 'reorder';
    }

    if (urgency === 'healthy') continue;

    const deficit = Math.max(0, optimal - stock);
    const containerSize = Math.max(1, item.quantityPerContainer ?? 1);
    const suggestedOrderUnits = Math.max(1, Math.ceil(deficit / containerSize));
    const estimatedOrderValueINR = Math.round(suggestedOrderUnits * Math.max(0, item.costPricePerUnitINR));

    recommendations.push({
      itemId: item.id,
      sku: item.sku,
      name: item.name,
      currentStock: stock,
      reorderThreshold: threshold,
      suggestedOrderUnits,
      estimatedOrderValueINR,
      urgency,
    });
  }

  return recommendations.sort((a, b) => {
    if (a.urgency !== b.urgency) return a.urgency === 'critical' ? -1 : 1;
    return b.estimatedOrderValueINR - a.estimatedOrderValueINR;
  });
}

export function findExpiringBackbarBatches(
  items: InventoryItemDetailed[],
  referenceIsoDate: string,
  withinDays = 45
): { itemId: string; sku: string; batchNumber: string; expiryDate: string; daysRemaining: number }[] {
  const refTime = new Date(referenceIsoDate).getTime();
  if (Number.isNaN(refTime)) return [];

  const matches: {
    itemId: string;
    sku: string;
    batchNumber: string;
    expiryDate: string;
    daysRemaining: number;
  }[] = [];

  for (const item of items) {
    for (const batch of item.batches ?? []) {
      const expTime = new Date(batch.expiryDate).getTime();
      if (Number.isNaN(expTime)) continue;
      const daysRemaining = Math.ceil((expTime - refTime) / (1000 * 60 * 60 * 24));
      if (daysRemaining <= withinDays) {
        matches.push({
          itemId: item.id,
          sku: item.sku,
          batchNumber: batch.batchNumber,
          expiryDate: batch.expiryDate,
          daysRemaining,
        });
      }
    }
  }

  return matches.sort((a, b) => a.daysRemaining - b.daysRemaining);
}
