// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { RAW_APOTHECARY_BOTANICALS, SAMPLE_COMPOUNDED_POTS } from '../src/data/apothecaryData';
import { MASTER_BRAND_PARTNERS, SAMPLE_CONSIGNMENT_DISPATCHES } from '../src/data/brandPartnershipData';

describe('apothecary and brand partnership catalogs', () => {
  it('validates botanical shelf-life and acid-mantle pH of compounded pots', () => {
    expect(RAW_APOTHECARY_BOTANICALS.length).toBeGreaterThan(0);
    for (const bot of RAW_APOTHECARY_BOTANICALS) {
      expect(bot.freshRefrigeratedShelfLifeDays).toBeGreaterThan(0);
      expect(bot.botanicalOrigin.length).toBeGreaterThan(2);
    }
    for (const pot of SAMPLE_COMPOUNDED_POTS) {
      expect(pot.scalpPhMeasured).toBeGreaterThanOrEqual(4.0);
      expect(pot.scalpPhMeasured).toBeLessThanOrEqual(6.0);
      expect(pot.activeBotanicals.length).toBeGreaterThan(0);
    }
  });

  it('validates brand commitments, rebates, and consignment invoice totals', () => {
    for (const partner of MASTER_BRAND_PARTNERS) {
      expect(partner.annualPurchaseCommitmentINR).toBeGreaterThan(0);
      expect(partner.rebateKickbackPercent).toBeGreaterThanOrEqual(0);
      expect(partner.rebateKickbackPercent).toBeLessThanOrEqual(50);
    }
    for (const batch of SAMPLE_CONSIGNMENT_DISPATCHES) {
      expect(batch.totalInvoiceINR).toBeGreaterThan(0);
      expect(batch.itemizedSkus.length).toBeGreaterThan(0);
      for (const sku of batch.itemizedSkus) {
        expect(sku.unitsShipped).toBeGreaterThan(0);
        expect(sku.unitInvoiceCostINR).toBeGreaterThan(0);
      }
    }
  });
});
