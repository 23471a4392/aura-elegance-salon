export interface HashedPinRecord {
  saltHex: string;
  hashHex: string;
  iterations: number;
  algorithm: 'PBKDF2-SHA256';
}

const DEFAULT_ITERATIONS = 100_000;

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function hexToBytes(hex: string): Uint8Array {
  const clean = hex.trim();
  const out = new Uint8Array(Math.floor(clean.length / 2));
  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

export function constantTimeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

export function generateSessionToken(byteLength = 32): string {
  const buf = new Uint8Array(Math.max(16, byteLength));
  globalThis.crypto.getRandomValues(buf);
  return bytesToHex(buf);
}

export async function hashStaffPin(
  pin: string,
  saltHex?: string,
  iterations = DEFAULT_ITERATIONS
): Promise<HashedPinRecord> {
  const enc = new TextEncoder();
  const saltBytes = saltHex ? hexToBytes(saltHex) : globalThis.crypto.getRandomValues(new Uint8Array(16));
  const keyMaterial = await globalThis.crypto.subtle.importKey(
    'raw',
    enc.encode(pin),
    'PBKDF2',
    false,
    ['deriveBits']
  );
  const derived = await globalThis.crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt: saltBytes as BufferSource,
      iterations,
      hash: 'SHA-256',
    },
    keyMaterial,
    256
  );

  return {
    saltHex: bytesToHex(saltBytes),
    hashHex: bytesToHex(new Uint8Array(derived)),
    iterations,
    algorithm: 'PBKDF2-SHA256',
  };
}

export async function verifyStaffPin(pin: string, record: HashedPinRecord): Promise<boolean> {
  if (!pin || !record?.saltHex || !record?.hashHex) return false;
  const candidate = await hashStaffPin(pin, record.saltHex, record.iterations || DEFAULT_ITERATIONS);
  return constantTimeEqual(candidate.hashHex, record.hashHex);
}
