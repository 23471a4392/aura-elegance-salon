// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { RECENT_PURCHASE_ORDERS_DATA, SALON_SUPPLIERS_DATA } from '../src/data/suppliersData';
import { LUXURY_SALON_SERVICES, SERVICE_CATEGORIES_METADATA } from '../src/data/servicesData';

describe('suppliers and master services catalogs', () => {
  it('validates supplier GSTINs, payment terms, and purchase orders', () => {
    const vendorIds = new Set(SALON_SUPPLIERS_DATA.map((v) => v.id));
    expect(vendorIds.size).toBe(SALON_SUPPLIERS_DATA.length);
    for (const v of SALON_SUPPLIERS_DATA) {
      expect(v.gstin).toMatch(/^[0-9A-Z]{15}$/);
      expect(v.paymentTermsDays).toBeGreaterThan(0);
      expect(v.rating).toBeGreaterThanOrEqual(1);
      expect(v.rating).toBeLessThanOrEqual(5);
    }
    for (const po of RECENT_PURCHASE_ORDERS_DATA) {
      expect(vendorIds.has(po.vendorId)).toBe(true);
      expect(po.grandTotalCostINR).toBeGreaterThanOrEqual(po.subtotalCostINR);
    }
  });

  it('validates master service catalog prices, durations, and category metadata', () => {
    expect(SERVICE_CATEGORIES_METADATA.length).toBeGreaterThan(5);
    const serviceIds = new Set(LUXURY_SALON_SERVICES.map((s) => s.id));
    expect(serviceIds.size).toBe(LUXURY_SALON_SERVICES.length);
    for (const s of LUXURY_SALON_SERVICES) {
      expect(s.basePriceINR).toBeGreaterThan(0);
      expect(s.baseDurationMinutes).toBeGreaterThan(0);
      expect(s.sacCode).toMatch(/^\d{6}$/);
    }
  });
});
