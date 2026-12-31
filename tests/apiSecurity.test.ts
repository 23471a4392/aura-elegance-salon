// @vitest-environment node
import { describe, expect, it } from 'vitest';
import {
  SlidingWindowRateLimiter,
  buildSecurityHeaders,
  validateInvoiceSubmission,
} from '../server/securityMiddleware.mjs';

describe('API Rate Limiter & Invoice Anti-Tamper Middleware', () => {
  it('enforces sliding-window request quotas and resets after window elapses', () => {
    const limiter = new SlidingWindowRateLimiter(3, 1000);
    expect(limiter.check('ip-1', 100).allowed).toBe(true);
    expect(limiter.check('ip-1', 200).allowed).toBe(true);
    expect(limiter.check('ip-1', 300).allowed).toBe(true);
    expect(limiter.check('ip-1', 400).allowed).toBe(false);
    expect(limiter.check('ip-1', 1500).allowed).toBe(true);
    expect(buildSecurityHeaders()['X-Content-Type-Options']).toBe('nosniff');
  });

  it('rejects tampered GST or grand total invoice payloads', () => {
    expect(
      validateInvoiceSubmission({
        customerName: 'Ananya',
        branchId: 'branch-indiranagar',
        taxableAmountINR: 10000,
        gstAmountINR: 1800,
        grandTotalINR: 11800,
      }).valid
    ).toBe(true);

    const tampered = validateInvoiceSubmission({
      customerName: 'Ananya',
      branchId: 'branch-indiranagar',
      taxableAmountINR: 10000,
      gstAmountINR: 100,
      grandTotalINR: 10100,
    });
    expect(tampered.valid).toBe(false);
    expect(tampered.reason).toContain('GST mismatch');
  });
});
