// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { RAW_APOTHECARY_BOTANICALS, SAMPLE_COMPOUNDED_POTS } from '../src/data/apothecaryData';
import {
  computeBatchShelfLifeDays,
  isAcidMantlePhSafe,
  isCompoundedBatchExpired,
  validateMasqueFormula,
} from '../src/apothecary/formulationEngine';

describe('Fresh Botanical Apothecary Formulation Safety Engine', () => {
  it('enforces acid mantle pH 4.2-5.5 and computes limiting ingredient shelf life', () => {
    expect(isAcidMantlePhSafe(4.8)).toBe(true);
    expect(isAcidMantlePhSafe(8.2)).toBe(false);
    expect(computeBatchShelfLifeDays(RAW_APOTHECARY_BOTANICALS)).toBe(3);

    const ok = validateMasqueFormula(4.8, RAW_APOTHECARY_BOTANICALS);
    expect(ok.safeToApply).toBe(true);
    expect(ok.shelfLifeDays).toBe(3);

    const bad = validateMasqueFormula(6.9, RAW_APOTHECARY_BOTANICALS);
    expect(bad.safeToApply).toBe(false);
  });

  it('detects expired compounded fresh masque pots accurately', () => {
    const pot = SAMPLE_COMPOUNDED_POTS[0];
    expect(isCompoundedBatchExpired(pot, '2026-09-05T00:00:00Z')).toBe(false);
    expect(isCompoundedBatchExpired(pot, '2026-09-07T00:00:00Z')).toBe(true);
  });
});
