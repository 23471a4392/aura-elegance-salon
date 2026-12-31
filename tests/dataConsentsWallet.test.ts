// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { CONSENT_WAIVER_TEMPLATES, SAMPLE_EXECUTED_WAIVERS } from '../src/data/consentWaiversData';
import { SAMPLE_DIGITAL_PASSES } from '../src/data/digitalWalletData';

describe('consent waivers and digital wallet catalogs', () => {
  it('validates informed consent templates and executed waivers', () => {
    const templates = Object.values(CONSENT_WAIVER_TEMPLATES);
    expect(templates.length).toBeGreaterThanOrEqual(4);
    for (const tpl of templates) {
      expect(tpl.contraindications.length).toBeGreaterThan(0);
      expect(tpl.mandatoryPreCare.length).toBeGreaterThan(0);
      expect(tpl.mandatoryPostCare.length).toBeGreaterThan(0);
      expect(tpl.governingRegulation.length).toBeGreaterThan(5);
    }
    for (const w of SAMPLE_EXECUTED_WAIVERS) {
      expect(w.waiverNumber).toMatch(/^WVR-/);
      expect(w.prePostCareAcknowledged).toBe(true);
    }
  });

  it('validates NFC digital membership passes and serial uniqueness', () => {
    const serials = new Set(SAMPLE_DIGITAL_PASSES.map((p) => p.passSerialNumber));
    expect(serials.size).toBe(SAMPLE_DIGITAL_PASSES.length);
    for (const pass of SAMPLE_DIGITAL_PASSES) {
      expect(pass.nfcUidHex).toMatch(/^([0-9A-F]{2}:)+[0-9A-F]{2}$/);
      expect(pass.pointsBalance).toBeGreaterThanOrEqual(0);
      expect(pass.activePassPerks.length).toBeGreaterThan(0);
      expect(pass.appleWalletPassTypeIdentifier).toMatch(/^pass\./);
    }
  });
});
