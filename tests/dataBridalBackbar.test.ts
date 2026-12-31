// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { MASTER_BRIDAL_CONTRACTS, SAMPLE_BRIDAL_TIMELINES } from '../src/data/bridalData';
import { MASTER_BACKBAR_CONSUMABLES } from '../src/data/backbarConsumablesData';

describe('bridal contracts and backbar consumables catalogs', () => {
  it('validates bridal milestones and contract pricing integrity', () => {
    for (let i = 1; i < SAMPLE_BRIDAL_TIMELINES.length; i++) {
      expect(SAMPLE_BRIDAL_TIMELINES[i].daysBeforeWedding).toBeLessThanOrEqual(
        SAMPLE_BRIDAL_TIMELINES[i - 1].daysBeforeWedding
      );
    }
    for (const ctr of MASTER_BRIDAL_CONTRACTS) {
      expect(ctr.contractNumber).toMatch(/^BRD-CTR-/);
      expect(ctr.pricingSummary.grandTotalINR).toBe(
        ctr.pricingSummary.taxableAmountINR + ctr.pricingSummary.gstAmountINR
      );
      expect(ctr.termsAccepted).toBe(true);
    }
  });

  it('validates backbar consumable SKUs, HSN codes, and thresholds', () => {
    const skus = new Set(MASTER_BACKBAR_CONSUMABLES.map((i) => i.sku));
    expect(skus.size).toBe(MASTER_BACKBAR_CONSUMABLES.length);
    for (const item of MASTER_BACKBAR_CONSUMABLES) {
      expect(item.costPricePerUnitINR).toBeGreaterThan(0);
      expect(item.optimalStockQuantity).toBeGreaterThanOrEqual(item.reorderLevelThreshold);
      expect(item.hsnCode).toMatch(/^\d{4,8}$/);
    }
  });
});
