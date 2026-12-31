// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { getSupportedLocales, translateKey } from '../src/i18n/dictionaries';

describe('Multilingual Salon UI Dictionaries (EN / KN / HI)', () => {
  it('resolves English, Kannada, and Hindi labels with graceful fallback', () => {
    expect(getSupportedLocales()).toEqual(['en', 'kn', 'hi']);
    expect(translateKey('en', 'book_now')).toBe('Book Appointment');
    expect(translateKey('kn', 'book_now').length).toBeGreaterThan(5);
    expect(translateKey('hi', 'book_now').length).toBeGreaterThan(5);
    expect(translateKey('kn', 'missing_key')).toBe('missing_key');
  });
});
