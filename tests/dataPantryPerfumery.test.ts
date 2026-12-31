// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { SANCTUARY_BEVERAGE_MENU, SAMPLE_BARISTA_TICKETS } from '../src/data/pantryMenuData';
import { PERFUMERY_INGREDIENTS, SAMPLE_FRAGRANCE_DOSSIERS } from '../src/data/perfumeryData';

describe('pantry menu and perfumery catalogs', () => {
  it('validates beverage menu brew times and barista tickets', () => {
    for (const bev of SANCTUARY_BEVERAGE_MENU) {
      expect(bev.brewTimeMinutes).toBeGreaterThan(0);
      expect(bev.ingredients.length).toBeGreaterThan(0);
      expect(bev.standardPriceINR).toBeGreaterThanOrEqual(0);
    }
    for (const t of SAMPLE_BARISTA_TICKETS) {
      expect(t.ticketNumber).toMatch(/^BAR-/);
      expect(t.items.length).toBeGreaterThan(0);
    }
  });

  it('validates perfumery note pyramid ratios and bespoke dossiers', () => {
    for (const ing of PERFUMERY_INGREDIENTS) {
      expect(ing.recommendedPercentageMin).toBeLessThanOrEqual(ing.recommendedPercentageMax);
      expect(ing.volatilityHours).toBeGreaterThan(0);
      expect(ing.unitCostPerMlINR).toBeGreaterThan(0);
    }
    for (const d of SAMPLE_FRAGRANCE_DOSSIERS) {
      expect([50, 100]).toContain(d.bottleSizeMl);
      expect(d.topNotes.length).toBeGreaterThan(0);
      expect(d.heartNotes.length).toBeGreaterThan(0);
      expect(d.baseNotes.length).toBeGreaterThan(0);
      expect(d.totalPriceINR).toBeGreaterThan(0);
    }
  });
});
