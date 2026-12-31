export class SlidingWindowRateLimiter {
  constructor(maxRequests = 60, windowMs = 60_000) {
    this.maxRequests = maxRequests;
    this.windowMs = windowMs;
    this.buckets = new Map();
  }

  check(clientKey, nowMs = Date.now()) {
    const key = String(clientKey || 'anonymous');
    const cutoff = nowMs - this.windowMs;
    const prev = this.buckets.get(key) || [];
    const active = prev.filter((ts) => ts > cutoff);

    if (active.length >= this.maxRequests) {
      const retryAfterMs = Math.max(100, active[0] + this.windowMs - nowMs);
      this.buckets.set(key, active);
      return { allowed: false, remaining: 0, retryAfterMs };
    }

    active.push(nowMs);
    this.buckets.set(key, active);
    return { allowed: true, remaining: this.maxRequests - active.length, retryAfterMs: 0 };
  }
}

export function validateInvoiceSubmission(payload) {
  if (!payload || typeof payload !== 'object') {
    return { valid: false, reason: 'Request body must be a JSON object.' };
  }
  const { customerName, taxableAmountINR, gstAmountINR, grandTotalINR, branchId } = payload;
  if (typeof customerName !== 'string' || customerName.trim().length < 2) {
    return { valid: false, reason: 'Valid customerName is required.' };
  }
  if (typeof branchId !== 'string' || !branchId.trim()) {
    return { valid: false, reason: 'Valid branchId is required.' };
  }
  if (!Number.isFinite(taxableAmountINR) || taxableAmountINR < 0 || taxableAmountINR > 5_000_000) {
    return { valid: false, reason: 'taxableAmountINR out of allowed range.' };
  }
  const expectedGst = Math.round(taxableAmountINR * 0.18);
  if (!Number.isFinite(gstAmountINR) || Math.abs(gstAmountINR - expectedGst) > 2) {
    return { valid: false, reason: 'GST mismatch detected (anti-tamper guard).' };
  }
  if (!Number.isFinite(grandTotalINR) || Math.abs(grandTotalINR - (taxableAmountINR + gstAmountINR)) > 2) {
    return { valid: false, reason: 'grandTotalINR does not match taxable + GST.' };
  }
  return { valid: true };
}

export function buildSecurityHeaders() {
  return {
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Cache-Control': 'no-store',
  };
}
