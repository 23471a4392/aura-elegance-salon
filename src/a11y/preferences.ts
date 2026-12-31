export interface AccessibilityPreferences {
  reducedMotion: boolean;
  highContrast: boolean;
  fontScale: 1 | 1.125 | 1.25;
}

const PREFS_KEY = 'aura_a11y_preferences';

export const DEFAULT_A11Y_PREFERENCES: AccessibilityPreferences = {
  reducedMotion: false,
  highContrast: false,
  fontScale: 1,
};

function sanitizeFontScale(value: unknown): 1 | 1.125 | 1.25 {
  if (value === 1.125 || value === 1.25) return value;
  return 1;
}

export function loadAccessibilityPreferences(
  storage: Pick<Storage, 'getItem'>
): AccessibilityPreferences {
  const raw = storage.getItem(PREFS_KEY);
  if (!raw) return { ...DEFAULT_A11Y_PREFERENCES };
  try {
    const parsed = JSON.parse(raw) as Partial<AccessibilityPreferences>;
    return {
      reducedMotion: Boolean(parsed.reducedMotion),
      highContrast: Boolean(parsed.highContrast),
      fontScale: sanitizeFontScale(parsed.fontScale),
    };
  } catch {
    return { ...DEFAULT_A11Y_PREFERENCES };
  }
}

export function saveAccessibilityPreferences(
  storage: Pick<Storage, 'setItem'>,
  prefs: AccessibilityPreferences
): void {
  const normalized: AccessibilityPreferences = {
    reducedMotion: Boolean(prefs.reducedMotion),
    highContrast: Boolean(prefs.highContrast),
    fontScale: sanitizeFontScale(prefs.fontScale),
  };
  storage.setItem(PREFS_KEY, JSON.stringify(normalized));
}

export function applyAccessibilityPreferences(
  root: HTMLElement,
  prefs: AccessibilityPreferences
): void {
  root.dataset.reducedMotion = prefs.reducedMotion ? 'true' : 'false';
  root.dataset.highContrast = prefs.highContrast ? 'true' : 'false';
  root.style.fontSize = `${Math.round(prefs.fontScale * 100)}%`;
}
