// @vitest-environment node
import { describe, expect, it } from 'vitest';
import {
  constantTimeEqual,
  generateSessionToken,
  hashStaffPin,
  verifyStaffPin,
} from '../src/security/authCrypto';

describe('WebCrypto PBKDF2-SHA256 PIN Auth & Session Tokens', () => {
  it('hashes and verifies staff PINs with unique random salts', async () => {
    const h1 = await hashStaffPin('4829', undefined, 10_000);
    const h2 = await hashStaffPin('4829', undefined, 10_000);
    expect(h1.saltHex).not.toBe(h2.saltHex);
    expect(h1.algorithm).toBe('PBKDF2-SHA256');
    expect(await verifyStaffPin('4829', h1)).toBe(true);
    expect(await verifyStaffPin('0000', h1)).toBe(false);
  });

  it('generates high-entropy session tokens and compares in constant time', () => {
    const t1 = generateSessionToken(24);
    const t2 = generateSessionToken(24);
    expect(t1.length).toBe(48);
    expect(t1).not.toBe(t2);
    expect(constantTimeEqual('abcd', 'abcd')).toBe(true);
    expect(constantTimeEqual('abcd', 'abce')).toBe(false);
    expect(constantTimeEqual('abcd', 'abc')).toBe(false);
  });
});
