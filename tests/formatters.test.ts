// @vitest-environment node
import { describe, expect, it } from 'vitest';
import {
  formatDurationMinutes,
  formatINR,
  formatIndianDenominations,
  maskEmailAddress,
  maskPhoneNumber,
} from '../src/utils/formatters';

describe('Core Formatters Smoke Suite', () => {
  it('formats INR amounts, Lakhs/Crores, and treatment durations', () => {
    expect(formatINR(12450)).toBe('₹12,450');
    expect(formatINR(0)).toBe('₹0');
    expect(formatIndianDenominations(250000)).toBe('₹2.50 Lakhs');
    expect(formatIndianDenominations(15000000)).toBe('₹1.50 Cr');
    expect(formatDurationMinutes(90)).toBe('1h 30m');
    expect(formatDurationMinutes(0)).toBe('0m');
  });

  it('masks sensitive customer contact details safely', () => {
    expect(maskPhoneNumber('+91 9876543210')).toBe('+91 98*** **210');
    expect(maskEmailAddress('ananya@auraelegance.com')).toBe('a***a@auraelegance.com');
  });
});
