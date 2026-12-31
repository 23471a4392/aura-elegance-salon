const HTML_ESCAPE_MAP: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
  '`': '&#96;',
};

const DANGEROUS_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

export function escapeHtml(input: unknown): string {
  const str = String(input ?? '');
  return str.replace(/[&<>"'`]/g, (ch) => HTML_ESCAPE_MAP[ch] ?? ch);
}

export function sanitizeCsvCell(input: unknown): string {
  if (input === null || input === undefined) return '';
  let str = String(input);
  if (/^[=+\-@\t\r]/.test(str)) {
    str = `'${str}`;
  }
  return str;
}

export function sanitizePlainText(input: unknown, maxLength = 500): string {
  const cleaned = String(input ?? '')
    .replace(/[\u0000-\u001F\u007F]/g, '')
    .replace(/<[^>]*>/g, '')
    .trim();
  return cleaned.length > maxLength ? cleaned.slice(0, maxLength) : cleaned;
}

export function clampFiniteNumber(
  value: unknown,
  min: number,
  max: number,
  fallback: number
): number {
  const num = typeof value === 'number' ? value : Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.max(min, Math.min(max, num));
}

export function safeJsonParse<T>(raw: string | null | undefined, fallback: T): T {
  if (!raw || typeof raw !== 'string') return fallback;
  try {
    const parsed = JSON.parse(raw, (key, value) => {
      if (DANGEROUS_KEYS.has(key)) return undefined;
      return value;
    });
    return (parsed === undefined ? fallback : parsed) as T;
  } catch {
    return fallback;
  }
}

export function computeRecordIntegrityHash(payload: unknown): string {
  const serialized = JSON.stringify(payload ?? '');
  let hash = 0x811c9dc5;
  for (let i = 0; i < serialized.length; i++) {
    hash ^= serialized.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, '0');
}

export function verifyRecordIntegrityHash(payload: unknown, expectedHash: string): boolean {
  if (!expectedHash || typeof expectedHash !== 'string') return false;
  return computeRecordIntegrityHash(payload) === expectedHash.toLowerCase();
}
