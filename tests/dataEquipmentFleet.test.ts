// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { SALON_EQUIPMENT_DATA } from '../src/data/equipmentData';
import { MASTER_VANITY_FLEET, SAMPLE_DESTINATION_WEDDINGS } from '../src/data/fleetData';

describe('equipment and mobile vanity fleet catalogs', () => {
  it('validates clinical equipment serials, purchase costs, and calibration dates', () => {
    const serials = new Set(SALON_EQUIPMENT_DATA.map((e) => e.serialNumber));
    expect(serials.size).toBe(SALON_EQUIPMENT_DATA.length);
    for (const eq of SALON_EQUIPMENT_DATA) {
      expect(eq.purchaseCostINR).toBeGreaterThan(0);
      expect(eq.lastCalibrationDate <= eq.nextCalibrationDueDate).toBe(true);
      expect(eq.totalOperatingHoursOrPulses).toBeGreaterThanOrEqual(0);
    }
  });

  it('validates mobile vanity trucks and destination wedding contracts', () => {
    const codes = new Set(MASTER_VANITY_FLEET.map((v) => v.vanityCode));
    expect(codes.size).toBe(MASTER_VANITY_FLEET.length);
    for (const van of MASTER_VANITY_FLEET) {
      expect(van.freshWaterTankLiters).toBeGreaterThan(0);
      expect(van.onboardAmenities.length).toBeGreaterThan(0);
    }
    for (const wed of SAMPLE_DESTINATION_WEDDINGS) {
      expect(wed.advanceDepositPaidINR).toBeLessThanOrEqual(wed.contractPackageTotalINR);
      expect(wed.artistTeamCount).toBeGreaterThan(0);
    }
  });
});
