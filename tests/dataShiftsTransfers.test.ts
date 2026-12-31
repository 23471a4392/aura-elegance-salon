// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { SAMPLE_EMERGENCY_CALLOUTS, SAMPLE_SHIFT_SWAPS } from '../src/data/shiftSwapData';
import { SAMPLE_STOCK_TRANSFERS } from '../src/data/stockTransferData';

describe('shift swaps and inter-branch stock transfers catalogs', () => {
  it('validates shift swap requests and emergency relief callouts', () => {
    for (const s of SAMPLE_SHIFT_SWAPS) {
      expect(s.requestNumber).toMatch(/^SWP-/);
      expect(s.requestingStaffId).toBeTruthy();
      expect(s.swapReason.length).toBeGreaterThan(5);
    }
    for (const c of SAMPLE_EMERGENCY_CALLOUTS) {
      expect(c.calloutNumber).toMatch(/^EMG-REL-/);
      expect(c.calloutAllowanceMultiplier).toBeGreaterThanOrEqual(1);
      expect(c.bonusAllowanceINR).toBeGreaterThanOrEqual(0);
    }
  });

  it('validates inter-branch stock transfer totals and distinct branches', () => {
    for (const trf of SAMPLE_STOCK_TRANSFERS) {
      expect(trf.transferNumber).toMatch(/^TRF-/);
      expect(trf.sourceBranchId).not.toBe(trf.destinationBranchId);
      expect(trf.items.length).toBeGreaterThan(0);
      const sumUnits = trf.items.reduce((acc, i) => acc + i.quantityDispatched, 0);
      expect(trf.totalUnitsDispatched).toBe(sumUnits);
      const sumVal = trf.items.reduce((acc, i) => acc + i.totalCostINR, 0);
      expect(trf.totalTransferValueINR).toBe(sumVal);
    }
  });
});
