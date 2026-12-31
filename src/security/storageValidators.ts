import { computeRecordIntegrityHash, safeJsonParse, verifyRecordIntegrityHash } from './sanitizer';

export interface SignedEnvelope<T> {
  version: number;
  savedAt: string;
  checksum: string;
  data: T;
}

export function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

export function isFiniteNonNegative(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0;
}

export function isValidIsoDate(value: unknown): value is string {
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value);
}

export function isValidInvoiceRecord(value: unknown): boolean {
  if (!value || typeof value !== 'object') return false;
  const obj = value as Record<string, unknown>;
  return (
    isNonEmptyString(obj.id) &&
    isNonEmptyString(obj.invoiceNumber) &&
    isNonEmptyString(obj.customerName) &&
    isFiniteNonNegative(obj.grandTotalINR)
  );
}

export function isValidAppointmentRecord(value: unknown): boolean {
  if (!value || typeof value !== 'object') return false;
  const obj = value as Record<string, unknown>;
  return (
    isNonEmptyString(obj.id) &&
    isNonEmptyString(obj.customerName) &&
    isValidIsoDate(obj.appointmentDate) &&
    isFiniteNonNegative(obj.totalDurationMinutes)
  );
}

export function isValidCustomerRecord(value: unknown): boolean {
  if (!value || typeof value !== 'object') return false;
  const obj = value as Record<string, unknown>;
  return isNonEmptyString(obj.id) && isNonEmptyString(obj.name);
}

export function filterValidRecords<T>(
  rawList: unknown,
  predicate: (entry: unknown) => boolean
): T[] {
  if (!Array.isArray(rawList)) return [];
  return rawList.filter((item) => predicate(item)) as T[];
}

export function wrapSignedEnvelope<T>(data: T, version = 1): SignedEnvelope<T> {
  return {
    version,
    savedAt: new Date().toISOString(),
    checksum: computeRecordIntegrityHash(data),
    data,
  };
}

export function readSignedEnvelope<T>(
  raw: string | null | undefined,
  validator?: (data: unknown) => boolean
): { valid: boolean; data: T | null; reason?: string } {
  const env = safeJsonParse<SignedEnvelope<T> | null>(raw, null);
  if (!env || typeof env !== 'object' || typeof env.checksum !== 'string') {
    return { valid: false, data: null, reason: 'Invalid or corrupted storage envelope.' };
  }
  if (!verifyRecordIntegrityHash(env.data, env.checksum)) {
    return { valid: false, data: null, reason: 'Storage checksum mismatch (tamper detected).' };
  }
  if (validator && !validator(env.data)) {
    return { valid: false, data: null, reason: 'Payload failed runtime schema validation.' };
  }
  return { valid: true, data: env.data };
}
