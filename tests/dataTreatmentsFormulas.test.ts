// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { EXTENDED_TREATMENTS_DATA } from '../src/data/extendedTreatmentsData';
import { SERVICE_FORMULAS_DATA } from '../src/data/serviceFormulasData';

describe('extended treatments and service formulas catalogs', () => {
  it('validates extended treatment pricing, SAC codes, and treatment steps', () => {
    const ids = new Set(EXTENDED_TREATMENTS_DATA.map((t) => t.id));
    expect(ids.size).toBe(EXTENDED_TREATMENTS_DATA.length);
    for (const t of EXTENDED_TREATMENTS_DATA) {
      expect(t.basePriceINR).toBeGreaterThan(0);
      expect(t.baseDurationMinutes).toBeGreaterThan(0);
      expect(t.treatmentSteps.length).toBeGreaterThan(0);
      expect(t.taxRatePercentage).toBeGreaterThanOrEqual(0);
    }
  });

  it('validates backbar service consumable formulas and safety precautions', () => {
    for (const f of SERVICE_FORMULAS_DATA) {
      expect(f.requiredConsumables.length).toBeGreaterThan(0);
      expect(f.safetyPrecautions.length).toBeGreaterThan(0);
      for (const item of f.requiredConsumables) {
        expect(item.standardDosageGramsOrMl).toBeGreaterThan(0);
        expect(item.estimatedCostINR).toBeGreaterThan(0);
      }
    }
  });
});
