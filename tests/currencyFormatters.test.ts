// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { SUPPORTED_CURRENCY_RATES } from '../src/data/forexRatesData';
import { formatSalonCurrency, formatSalonDate } from '../src/i18n/currencyFormatters';

describe('currencyFormatters', () => {
  it('formats INR across supported locales and converts tourist currencies', () => {
    expect(formatSalonCurrency(12500, 'en', 'INR')).toContain('12,500');
    expect(formatSalonCurrency(NaN, 'en', 'INR')).toContain('0');

    const usd = SUPPORTED_CURRENCY_RATES.find((c) => c.code === 'USD');
    expect(usd).toBeDefined();
    if (usd) {
      const converted = formatSalonCurrency(10000, 'en', 'USD');
      expect(converted).toContain('119.8');
    }
  });

  it('formats valid ISO dates and returns raw string for invalid input', () => {
    expect(formatSalonDate('2026-09-02', 'en')).toContain('2026');
    expect(formatSalonDate('not-a-date', 'en')).toBe('not-a-date');
  });
});
