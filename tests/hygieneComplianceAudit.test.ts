// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { MASTER_BIOHAZARD_BATCHES, MASTER_MSDS_RECORDS } from '../src/data/msdsSafetyData';
import { auditHygieneAndSafety, isAutoclaveCycleCompliant } from '../src/hygiene/complianceAudit';

describe('hygiene complianceAudit', () => {
  it('validates Class-B autoclave sterilization parameters strictly', () => {
    expect(
      isAutoclaveCycleCompliant({
        batchNumber: 'AC-01',
        temperatureCelsius: 134,
        pressureBar: 2.1,
        durationMinutes: 4,
        biologicalSporePassed: true,
      })
    ).toBe(true);

    expect(
      isAutoclaveCycleCompliant({
        batchNumber: 'AC-02',
        temperatureCelsius: 131,
        pressureBar: 2.1,
        durationMinutes: 4,
        biologicalSporePassed: true,
      })
    ).toBe(false);
  });

  it('audits real MSDS and KSPCB biohazard manifests and flags failures', () => {
    const clean = auditHygieneAndSafety(MASTER_MSDS_RECORDS, MASTER_BIOHAZARD_BATCHES, [
      {
        batchNumber: 'AC-10',
        temperatureCelsius: 134.5,
        pressureBar: 2.2,
        durationMinutes: 5,
        biologicalSporePassed: true,
      },
    ]);
    expect(clean.compliant).toBe(true);
    expect(clean.highHazardChemicalsCount).toBe(2);
    expect(clean.totalBiohazardWeightKg).toBe(17);

    const failing = auditHygieneAndSafety(MASTER_MSDS_RECORDS, MASTER_BIOHAZARD_BATCHES, [
      {
        batchNumber: 'AC-BAD',
        temperatureCelsius: 121,
        pressureBar: 1.5,
        durationMinutes: 2,
        biologicalSporePassed: false,
      },
    ]);
    expect(failing.compliant).toBe(false);
    expect(failing.issues[0].code).toBe('AUTOCLAVE_BELOW_SPEC');
  });
});
