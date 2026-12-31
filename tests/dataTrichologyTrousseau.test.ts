// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { HAIR_BASE_LEVELS, FUSIO_DOSE_CATALOG } from '../src/data/trichologyData';
import { SAMPLE_MONOGRAM_ORDERS, SAMPLE_STEAMING_QUEUE } from '../src/data/trousseauData';

describe('trichology and trousseau catalogs', () => {
  it('validates hair base levels 1-10 and Fusio-Dose catalog', () => {
    expect(HAIR_BASE_LEVELS.length).toBe(10);
    for (let i = 0; i < HAIR_BASE_LEVELS.length; i++) {
      expect(HAIR_BASE_LEVELS[i].level).toBe(i + 1);
      expect(HAIR_BASE_LEVELS[i].recommendedNeutralizer.length).toBeGreaterThan(2);
    }
    for (const combo of FUSIO_DOSE_CATALOG) {
      expect(combo.priceINR).toBeGreaterThan(0);
      expect(combo.recommendedFrequencyWeeks).toBeGreaterThan(0);
    }
  });

  it('validates bridal monogram orders and garment steaming tickets', () => {
    for (const ord of SAMPLE_MONOGRAM_ORDERS) {
      expect(ord.orderCode).toMatch(/^MNG-/);
      expect(ord.monogramInitials.length).toBeGreaterThan(0);
    }
    for (const item of SAMPLE_STEAMING_QUEUE) {
      expect(item.ticketNumber).toMatch(/^STM-/);
      expect(item.designerLabel.length).toBeGreaterThan(2);
    }
  });
});
