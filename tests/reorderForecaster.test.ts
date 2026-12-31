// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { MASTER_BACKBAR_CONSUMABLES } from '../src/data/backbarConsumablesData';
import {
  findExpiringBackbarBatches,
  forecastBackbarReorders,
} from '../src/inventory/reorderForecaster';

describe('reorderForecaster', () => {
  it('flags critical and reorder items and rounds up to full containers', () => {
    const sample = MASTER_BACKBAR_CONSUMABLES.slice(0, 2).map((item, idx) => ({
      ...item,
      totalUnitsInStock: idx === 0 ? 100 : item.reorderLevelThreshold,
    }));

    const recs = forecastBackbarReorders(sample);
    expect(recs).toHaveLength(2);
    expect(recs[0].urgency).toBe('critical');
    expect(recs[0].suggestedOrderUnits).toBeGreaterThan(0);
    expect(recs[1].urgency).toBe('reorder');
  });

  it('finds INOA color batch expiring within 45 days of Sep 2026', () => {
    const expiring = findExpiringBackbarBatches(MASTER_BACKBAR_CONSUMABLES, '2026-09-01', 45);
    expect(expiring.some((b) => b.batchNumber === 'LOT-INOA-8902')).toBe(true);
    expect(expiring[0].daysRemaining).toBeLessThanOrEqual(45);
  });
});
