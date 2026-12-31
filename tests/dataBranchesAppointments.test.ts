// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { MASTER_APPOINTMENTS_DATA } from '../src/data/appointmentsData';
import { LUXURY_BRANCHES } from '../src/data/branchesData';

describe('branches and appointments catalogs', () => {
  it('validates Bengaluru luxury branch metadata and suite counts', () => {
    expect(LUXURY_BRANCHES.length).toBeGreaterThanOrEqual(5);
    const ids = new Set(LUXURY_BRANCHES.map((b) => b.id));
    expect(ids.size).toBe(LUXURY_BRANCHES.length);
    for (const br of LUXURY_BRANCHES) {
      expect(br.pincode).toMatch(/^560\d{3}$/);
      expect(br.totalStylingChairs).toBeGreaterThan(0);
      expect(br.suites.length).toBeGreaterThan(0);
    }
  });

  it('validates appointment branch references and positive service durations/prices', () => {
    const branchIds = new Set(LUXURY_BRANCHES.map((b) => b.id));
    const refs = new Set(MASTER_APPOINTMENTS_DATA.map((a) => a.bookingReferenceNumber));
    expect(refs.size).toBe(MASTER_APPOINTMENTS_DATA.length);
    for (const apt of MASTER_APPOINTMENTS_DATA) {
      expect(branchIds.has(apt.branchId)).toBe(true);
      expect(apt.totalDurationMinutes).toBeGreaterThan(0);
      expect(apt.serviceItems.length).toBeGreaterThan(0);
      for (const item of apt.serviceItems) {
        expect(item.price).toBeGreaterThan(0);
        expect(item.durationMinutes).toBeGreaterThan(0);
      }
    }
  });
});
