# Aura Elegance — Testing Strategy

## Framework & Runtime
- **Runner:** Vitest (`pool: 'forks'`, `testTimeout: 15000`)
- **DOM & Component Assertions:** `jsdom`, `@testing-library/react`, `@testing-library/jest-dom`
- **Fast Pure-Node Suites:** Non-DOM modules declare `// @vitest-environment node` at line 1 so unit and data integrity suites execute in sub-second time.

## Test Pyramid
1. **Security & Core Engine Unit Tests** — Sanitizer XSS/CSV guards, JSON safety, PBKDF2 PIN auth, session lockout, REST API rate-limiting and GST anti-tamper, offline queue, tax/loyalty/pricing/scheduling/commission/inventory/bridal/hygiene/voucher/royalty/NPS/CEU/apothecary/search engines.
2. **Performance, PWA, Worker, A11y & i18n Tests** — Service worker lifecycle, offline booking vault, connectivity classifier, install prompt cooldown, LRU cache, object pool, priority task scheduler, typed analytics worker client, WCAG contrast checker, ARIA live announcer, focus trap, shortcut registry, EN/KN/HI dictionary coverage, and currency formatting.
3. **Domain Catalog Integrity Tests (`tests/data*.test.ts`)** — Validates unique IDs/SKUs/codes, non-negative prices/stock, GSTIN/HSN/SAC/CAS/SHA-256 formats, chronological dates, percentage sums, and cross-catalog references (such as appointments → branches and purchase orders → suppliers).
4. **UI Primitive & Luxury Suite Component Tests (`tests/ui*.test.tsx`, `tests/suite*.test.tsx`)** — Verifies interactive rendering, error states, Escape/click dismissal, loading/disabled guards, tab switching, and suite smoke coverage.

## Commands
```bash
npm test              # Full Vitest run
npm run test:watch    # Interactive watch mode
npx tsc --noEmit -p tsconfig.app.json
npm run build         # Production Vite bundle verification
```
