import { describe, expect, it } from 'vitest';
import {
  applyAccessibilityPreferences,
  DEFAULT_A11Y_PREFERENCES,
  loadAccessibilityPreferences,
  saveAccessibilityPreferences,
} from '../src/a11y/preferences';
import { installMockStorage } from './mockStorage';

describe('accessibility preferences', () => {
  it('persists, sanitizes, and applies accessibility settings to root element', () => {
    const storage = installMockStorage();
    expect(loadAccessibilityPreferences(storage)).toEqual(DEFAULT_A11Y_PREFERENCES);

    saveAccessibilityPreferences(storage, {
      reducedMotion: true,
      highContrast: true,
      fontScale: 1.25,
    });
    const loaded = loadAccessibilityPreferences(storage);
    expect(loaded).toEqual({ reducedMotion: true, highContrast: true, fontScale: 1.25 });

    const root = document.createElement('div');
    applyAccessibilityPreferences(root, loaded);
    expect(root.dataset.reducedMotion).toBe('true');
    expect(root.dataset.highContrast).toBe('true');
    expect(root.style.fontSize).toBe('125%');

    storage.setItem('aura_a11y_preferences', '{broken-json');
    expect(loadAccessibilityPreferences(storage)).toEqual(DEFAULT_A11Y_PREFERENCES);
  });
});
