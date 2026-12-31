// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { computeContrastRatio, meetsWcagAA } from '../src/a11y/contrastChecker';

describe('WCAG Color Contrast Checker (Aura Elegance Palette)', () => {
  it('verifies burgundy and charcoal text contrast on warm alabaster ivory', () => {
    // Deep Wine (#8C2D4A) on Warm Ivory (#FAF7F2)
    expect(computeContrastRatio('#8C2D4A', '#FAF7F2')).toBeGreaterThan(6);
    expect(meetsWcagAA('#8C2D4A', '#FAF7F2')).toBe(true);
    // Stone 900 (#1C1917) on White (#FFFFFF)
    expect(meetsWcagAA('#1C1917', '#FFFFFF')).toBe(true);
    // Invalid hex guard
    expect(computeContrastRatio('bad', '#FFFFFF')).toBe(0);
  });
});
