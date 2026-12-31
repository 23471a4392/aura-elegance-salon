// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { MASTER_CRM_TRIGGERS, SAMPLE_BROADCAST_BATCHES } from '../src/data/messagingAutomationData';
import { SAMPLE_MICROBIOME_PROFILES, SAMPLE_PHOTOTRICHOGRAM_SCANS } from '../src/data/microbiomeData';

describe('messaging automation and microbiome catalogs', () => {
  it('validates CRM triggers and WhatsApp broadcast delivery funnels', () => {
    for (const trig of MASTER_CRM_TRIGGERS) {
      expect(trig.deliverySuccessRatePercent).toBeGreaterThan(0);
      expect(trig.deliverySuccessRatePercent).toBeLessThanOrEqual(100);
      expect(trig.templateSnippet.length).toBeGreaterThan(10);
    }
    for (const b of SAMPLE_BROADCAST_BATCHES) {
      expect(b.deliveryStats.delivered).toBeLessThanOrEqual(b.deliveryStats.sent);
      expect(b.deliveryStats.read).toBeLessThanOrEqual(b.deliveryStats.delivered);
      expect(b.deliveryStats.clickedBook).toBeLessThanOrEqual(b.deliveryStats.read);
    }
  });

  it('validates scalp microbiome percentages and phototrichogram sums', () => {
    for (const p of SAMPLE_MICROBIOME_PROFILES) {
      const sum =
        p.malasseziaRestrictaFungalPercent +
        p.cutibacteriumAcnesBacterialPercent +
        p.staphylococcusEpidermidisPercent;
      expect(sum).toBeLessThanOrEqual(105);
      expect(p.scalpSebumLipidPpm).toBeGreaterThan(0);
    }
    for (const scan of SAMPLE_PHOTOTRICHOGRAM_SCANS) {
      expect(
        scan.anagenGrowthPhasePercent + scan.telogenSheddingPhasePercent + scan.dystrophicBulbPercent
      ).toBe(100);
      expect(scan.averageShaftDiameterMicrons).toBeGreaterThan(40);
    }
  });
});
