// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { CAPEX_ASSETS_SAMPLE, FRANCHISE_HUB_CONTRACTS, SAMPLE_MYSTERY_AUDIT } from '../src/data/franchiseData';
import { MASTER_IOT_SENSORS, SAMPLE_DESALINATION_DATA } from '../src/data/iotSensorsData';

describe('franchise and IoT sensor catalogs', () => {
  it('validates franchise contracts, mystery audits, and capex assets', () => {
    for (const f of FRANCHISE_HUB_CONTRACTS) {
      expect(f.monthlyGrossTurnoverINR).toBeGreaterThan(0);
      expect(f.lastAuditScorePercent).toBeGreaterThanOrEqual(0);
      expect(f.lastAuditScorePercent).toBeLessThanOrEqual(100);
    }
    expect(SAMPLE_MYSTERY_AUDIT.categories.length).toBeGreaterThan(0);
    for (const asset of CAPEX_ASSETS_SAMPLE) {
      expect(asset.currentBookValueINR).toBeLessThanOrEqual(asset.originalCostINR);
      expect(asset.usefulLifeYears).toBeGreaterThan(0);
    }
  });

  it('validates IoT water/air sensors and RO desalination telemetry', () => {
    const tags = new Set(MASTER_IOT_SENSORS.map((s) => s.sensorTag));
    expect(tags.size).toBe(MASTER_IOT_SENSORS.length);
    for (const sensor of MASTER_IOT_SENSORS) {
      expect(Number.isFinite(sensor.currentValue)).toBe(true);
      expect(sensor.targetSafeRange.length).toBeGreaterThan(0);
    }
    expect(SAMPLE_DESALINATION_DATA.permeatePureWaterTdsPpm).toBeLessThan(
      SAMPLE_DESALINATION_DATA.feedWaterTdsPpm
    );
    expect(SAMPLE_DESALINATION_DATA.rejectionRatePercent).toBeGreaterThan(50);
  });
});
