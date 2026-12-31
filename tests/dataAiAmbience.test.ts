// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { CONCIERGE_KNOWLEDGE_BASE, PRESET_RITUAL_PLANS } from '../src/data/aiStylistData';
import { SANCTUARY_LIGHTING_ZONES, SANCTUARY_SOUNDSCAPES } from '../src/data/ambienceData';

describe('aiStylist and ambience catalogs', () => {
  it('validates AI concierge KB entries and ritual plan cost totals', () => {
    expect(CONCIERGE_KNOWLEDGE_BASE.length).toBeGreaterThan(0);
    const ids = new Set(CONCIERGE_KNOWLEDGE_BASE.map((e) => e.id));
    expect(ids.size).toBe(CONCIERGE_KNOWLEDGE_BASE.length);
    for (const entry of CONCIERGE_KNOWLEDGE_BASE) {
      expect(entry.keywords.length).toBeGreaterThan(0);
      expect(entry.suggestedAnswer.length).toBeGreaterThan(20);
    }
    for (const plan of PRESET_RITUAL_PLANS) {
      expect(plan.durationWeeks).toBeGreaterThan(0);
      expect(plan.totalEstimatedINR).toBeGreaterThan(0);
      expect(plan.recommendedSteps.length).toBeGreaterThan(0);
    }
  });

  it('validates sanctuary lighting CRI/Kelvin and soundscape volumes', () => {
    for (const zone of SANCTUARY_LIGHTING_ZONES) {
      expect(zone.colorTemperatureKelvin).toBeGreaterThanOrEqual(2000);
      expect(zone.colorTemperatureKelvin).toBeLessThanOrEqual(6500);
      expect(zone.luxIntensityPercent).toBeGreaterThanOrEqual(0);
      expect(zone.luxIntensityPercent).toBeLessThanOrEqual(100);
      expect(zone.colorRenderingIndexCRI).toBeGreaterThanOrEqual(90);
    }
    for (const ch of SANCTUARY_SOUNDSCAPES) {
      expect(ch.currentVolumePercent).toBeGreaterThanOrEqual(0);
      expect(ch.currentVolumePercent).toBeLessThanOrEqual(100);
    }
  });
});
