// @vitest-environment node
import { describe, expect, it } from 'vitest';
import {
  clampFiniteNumber,
  computeRecordIntegrityHash,
  escapeHtml,
  safeJsonParse,
  sanitizeCsvCell,
  sanitizePlainText,
  verifyRecordIntegrityHash,
} from '../src/security/sanitizer';

describe('Security Sanitizer, Safe JSON & Integrity Hashing', () => {
  it('escapes HTML payloads and neutralizes CSV formula injection prefixes', () => {
    expect(escapeHtml('<script>alert("x")</script>')).toBe(
      '&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;'
    );
    expect(sanitizeCsvCell('=CMD("calc")')).toBe("'=CMD(\"calc\")");
    expect(sanitizeCsvCell('+100')).toBe("'+100");
    expect(sanitizeCsvCell('@SUM(A1)')).toBe("'@SUM(A1)");
    expect(sanitizeCsvCell('HydraFacial MD')).toBe('HydraFacial MD');
  });

  it('strips prototype pollution keys in safeJsonParse and clamps numeric bounds', () => {
    const parsed = safeJsonParse<Record<string, unknown>>(
      '{"name":"Ananya","__proto__":{"isAdmin":true},"constructor":{"bad":1}}',
      {}
    );
    expect(parsed.name).toBe('Ananya');
    expect(({} as Record<string, unknown>).isAdmin).toBeUndefined();
    expect(safeJsonParse('{broken', { ok: true })).toEqual({ ok: true });
    expect(clampFiniteNumber(Number.NaN, 0, 100, 42)).toBe(42);
    expect(clampFiniteNumber(250, 0, 100, 42)).toBe(100);
    expect(sanitizePlainText('<b>VIP</b>\u0000 Note', 50)).toBe('VIP Note');
  });

  it('computes and verifies deterministic integrity checksums', () => {
    const invoice = { invoiceNumber: 'INV-2026-01', total: 4720 };
    const hash = computeRecordIntegrityHash(invoice);
    expect(verifyRecordIntegrityHash(invoice, hash)).toBe(true);
    expect(verifyRecordIntegrityHash({ ...invoice, total: 99 }, hash)).toBe(false);
  });
});
