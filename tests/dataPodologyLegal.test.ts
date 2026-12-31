// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { PODOLOGY_CONDITIONS, RUSSIAN_EFILE_BITS } from '../src/data/podologyData';
import { MASTER_LEGAL_CONTRACTS, MASTER_TRADE_SECRETS } from '../src/data/salonLegalData';

describe('podology and legal compliance catalogs', () => {
  it('validates podology conditions and Russian e-file RPM tolerances', () => {
    for (const cond of PODOLOGY_CONDITIONS) {
      expect(cond.standardChargeINR).toBeGreaterThan(0);
      expect(cond.contraindications.length).toBeGreaterThan(0);
    }
    for (const bit of RUSSIAN_EFILE_BITS) {
      expect(bit.maxSafeRPM).toBeGreaterThan(0);
      expect(bit.angleToNailPlateDegrees).toBeGreaterThanOrEqual(0);
      expect(bit.angleToNailPlateDegrees).toBeLessThanOrEqual(90);
    }
  });

  it('validates masked Aadhaar, SHA-256 signatures, and trade secret records', () => {
    for (const leg of MASTER_LEGAL_CONTRACTS) {
      expect(leg.signatoryAadhaarMasked).toMatch(/^XXXX-XXXX-\d{4}$/);
      expect(leg.sha256SignatureHash).toMatch(/^[a-f0-9]{64}$/);
      expect(leg.effectiveDate <= leg.validUntilDate).toBe(true);
    }
    for (const sec of MASTER_TRADE_SECRETS) {
      expect(sec.secretCode).toMatch(/^SEC-/);
      expect(sec.formulationOverview.length).toBeGreaterThan(10);
    }
  });
});
