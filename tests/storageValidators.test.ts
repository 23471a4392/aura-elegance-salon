// @vitest-environment node
import { describe, expect, it } from 'vitest';
import {
  filterValidRecords,
  isValidAppointmentRecord,
  isValidCustomerRecord,
  isValidInvoiceRecord,
  readSignedEnvelope,
  wrapSignedEnvelope,
} from '../src/security/storageValidators';

describe('Runtime Storage Schema Validators & Signed Envelopes', () => {
  it('filters out malformed invoice, appointment, and customer records', () => {
    const invoices = filterValidRecords(
      [
        { id: 'inv-1', invoiceNumber: 'AURA-01', customerName: 'Ananya', grandTotalINR: 4720 },
        { id: 'inv-bad', invoiceNumber: '', customerName: 'X', grandTotalINR: -50 },
        null,
      ],
      isValidInvoiceRecord
    );
    expect(invoices.length).toBe(1);

    expect(
      isValidAppointmentRecord({
        id: 'apt-1',
        customerName: 'Kavya',
        appointmentDate: '2026-12-31',
        totalDurationMinutes: 60,
      })
    ).toBe(true);
    expect(isValidAppointmentRecord({ id: 'apt-bad', customerName: 'Kavya', appointmentDate: 'bad', totalDurationMinutes: 60 })).toBe(false);
    expect(isValidCustomerRecord({ id: 'c1', name: 'Priya' })).toBe(true);
  });

  it('detects tampered storage payloads via checksum verification', () => {
    const env = wrapSignedEnvelope([{ id: 'c1', name: 'Ananya' }]);
    const raw = JSON.stringify(env);
    expect(readSignedEnvelope(raw, Array.isArray).valid).toBe(true);

    const tampered = raw.replace('Ananya', 'Mallory');
    const result = readSignedEnvelope(tampered, Array.isArray);
    expect(result.valid).toBe(false);
    expect(result.reason).toContain('checksum');
  });
});
