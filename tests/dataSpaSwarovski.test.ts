// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { AYURVEDIC_HERBAL_OILS, CHAKRA_STONE_MAP } from '../src/data/spaTherapyData';
import { MASTER_SWAROVSKI_CRYSTALS, SAMPLE_CRYSTAL_DESIGNS } from '../src/data/swarovskiData';

describe('spa therapy and Swarovski crystallography catalogs', () => {
  it('validates safe Ayurvedic oil temperatures and chakra stone points', () => {
    for (const oil of AYURVEDIC_HERBAL_OILS) {
      expect(oil.recommendedInfusionTempCelsius).toBeGreaterThanOrEqual(35);
      expect(oil.recommendedInfusionTempCelsius).toBeLessThanOrEqual(42);
      expect(oil.flowRateMlPerMin).toBeGreaterThan(0);
      expect(oil.priceINR).toBeGreaterThan(0);
    }
    expect(CHAKRA_STONE_MAP.length).toBeGreaterThanOrEqual(5);
  });

  it('validates Swarovski crystal SKUs and design references', () => {
    const skus = new Set(MASTER_SWAROVSKI_CRYSTALS.map((c) => c.skuCode));
    expect(skus.size).toBe(MASTER_SWAROVSKI_CRYSTALS.length);
    for (const c of MASTER_SWAROVSKI_CRYSTALS) {
      expect(c.pricePerUnitINR).toBeGreaterThan(0);
      expect(c.stockOnHandUnits).toBeGreaterThanOrEqual(0);
    }
    for (const design of SAMPLE_CRYSTAL_DESIGNS) {
      expect(design.totalPriceINR).toBeGreaterThan(0);
      for (const item of design.chosenCrystalBouquet) {
        expect(skus.has(item.crystalSku)).toBe(true);
        expect(item.count).toBeGreaterThan(0);
      }
    }
  });
});
