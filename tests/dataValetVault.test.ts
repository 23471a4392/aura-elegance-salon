// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { MASTER_CHAUFFEUR_PAGING, MASTER_EV_CHARGING_BAYS } from '../src/data/valetFleetData';
import { MASTER_LOCKERS, SAMPLE_JEWELLERY_DEPOSITS, SAMPLE_VALET_VEHICLES } from '../src/data/valetVaultData';

describe('valet EV fleet and concierge vault catalogs', () => {
  it('validates EV charging state-of-charge progression and chauffeur paging', () => {
    for (const bay of MASTER_EV_CHARGING_BAYS) {
      expect(bay.initialSocPercent).toBeGreaterThanOrEqual(0);
      expect(bay.currentSocPercent).toBeLessThanOrEqual(100);
      expect(bay.currentSocPercent).toBeGreaterThanOrEqual(bay.initialSocPercent);
      expect(bay.chargingPowerKw).toBeGreaterThan(0);
    }
    for (const p of MASTER_CHAUFFEUR_PAGING) {
      expect(p.sanctuaryPorteCochereArrivalMinutes).toBeGreaterThanOrEqual(0);
      expect(p.chauffeurMobileNumber).toBeTruthy();
    }
  });

  it('validates locker numbers, dual-witness jewellery deposits, and valet tokens', () => {
    const lockers = new Set(MASTER_LOCKERS.map((l) => l.lockerNumber));
    expect(lockers.size).toBe(MASTER_LOCKERS.length);
    for (const dep of SAMPLE_JEWELLERY_DEPOSITS) {
      expect(dep.estimatedInsuranceValueINR).toBeGreaterThan(0);
      expect(dep.dualWitnessStaff1).not.toBe(dep.dualWitnessStaff2);
      expect(lockers.has(dep.lockerNumber)).toBe(true);
    }
    for (const v of SAMPLE_VALET_VEHICLES) {
      expect(v.tokenNumber).toMatch(/^VLT-/);
    }
  });
});
