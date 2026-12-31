// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { MASTER_MARKETING_CAMPAIGNS } from '../src/data/campaignsData';
import { HYGIENE_PROTOCOLS_DATA } from '../src/data/cleaningChecklistsData';

describe('campaigns and hygiene checklists catalogs', () => {
  it('validates marketing campaign funnel invariants and dates', () => {
    const codes = new Set(MASTER_MARKETING_CAMPAIGNS.map((c) => c.code));
    expect(codes.size).toBe(MASTER_MARKETING_CAMPAIGNS.length);
    for (const cmp of MASTER_MARKETING_CAMPAIGNS) {
      expect(cmp.startDate <= cmp.endDate).toBe(true);
      expect(cmp.metrics.messagesDelivered).toBeLessThanOrEqual(cmp.metrics.recipientsTargeted);
      expect(cmp.metrics.openedCount).toBeLessThanOrEqual(cmp.metrics.messagesDelivered);
      expect(cmp.metrics.roiMultiplier).toBeGreaterThanOrEqual(0);
    }
  });

  it('validates SOP hygiene checklists and mandatory items', () => {
    const codes = new Set(HYGIENE_PROTOCOLS_DATA.map((p) => p.code));
    expect(codes.size).toBe(HYGIENE_PROTOCOLS_DATA.length);
    for (const sop of HYGIENE_PROTOCOLS_DATA) {
      expect(sop.code).toMatch(/^SOP-HYG-/);
      expect(sop.estimatedDurationMinutes).toBeGreaterThan(0);
      expect(sop.mandatoryChecklistItems.length).toBeGreaterThan(0);
      expect(sop.ppeRequired.length).toBeGreaterThan(0);
    }
  });
});
