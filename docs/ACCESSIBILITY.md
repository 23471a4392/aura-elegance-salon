# Aura Elegance — Accessibility & Localization Guide

## WCAG Utilities (`src/a11y/`)
- **`contrastChecker.ts`** — Computes WCAG 2.1 relative luminance and contrast ratios (`AA >= 4.5:1` normal text, `>= 3:1` large text, `AAA >= 7:1`) to validate luxury ivory, champagne, burgundy (`#8C2D4A`), and antique gold palettes.
- **`liveAnnouncer.ts`** — Manages polite/assertive ARIA live regions so screen readers announce booking confirmations, queue transitions, and validation alerts without stealing focus.
- **`focusTrap.ts`** — Traps `Tab` and `Shift+Tab` inside open modals/dialogs, supports `Escape` dismissal, and restores focus to the triggering element upon close.
- **`keyboardShortcuts.ts`** — Global shortcut registry that ignores bare keys when typing inside editable inputs/textareas/selects while allowing modified shortcuts such as `Ctrl+K`.
- **`preferences.ts`** — Persists and applies `reducedMotion`, `highContrast`, and `fontScale` (`1`, `1.125`, `1.25`) preferences to the root document element.

## Error Recovery
- **`src/components/common/ErrorBoundary.tsx`** — Class-based React error boundary that catches render exceptions in isolated suites, emits telemetry hooks, and provides a 1-click retry recovery flow.

## Multilingual & Multi-Currency Support (`src/i18n/`)
- **`dictionaries.ts`** — Provides English (`en`), Kannada (`kn`), and Hindi (`hi`) UI copy with graceful English fallback.
- **`currencyFormatters.ts`** — Formats `INR` amounts using `Intl.NumberFormat` across `en-IN`, `kn-IN`, `hi-IN` and converts tourist invoices via `src/data/forexRatesData.ts`.
