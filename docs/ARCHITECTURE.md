# Aura Elegance — System Architecture

## Overview
Aura Elegance is a React 19 + TypeScript + Vite luxury beauty parlour management and e-commerce platform serving six distinct role portals (Customer, Beautician, Receptionist, Operations Manager, Founder/CEO, Cleaning & Hygiene Staff) across five Bengaluru flagship sanctuaries.

## Layer Structure
- **`src/components/ui/`** — Luxury design-system primitives (`Badge`, `Button`, `Card`, `EmptyState`, `Input`, `Select`, `SearchBar`, `FilterDropdown`, `Pagination`, `Tabs`, `Modal`, `ConfirmationDialog`, `DataTable`, `LoadingSkeleton`).
- **`src/components/*/*Suite.tsx`** — Specialized domain suites covering bridal couture, trichology, Panchakarma spa, microbiome diagnostics, Swarovksi nail crystallography, apothecary compounding, MSDS/biohazard compliance, acoustics, EV valet fleet, voice IVR, franchise governance, and digital NFC membership passes.
- **`src/data/`** — 50+ strongly typed static domain catalogs representing services, backbar consumables, branches, staff, appointments, invoices, packages, coupons, and clinical telemetry.
- **`src/utils/`, `src/analytics/`, `src/academy/`, `src/apothecary/`, `src/bridal/`, `src/franchise/`, `src/hygiene/`, `src/inventory/`, `src/loyalty/`, `src/sentiment/`, `src/search/`** — Pure domain engines for GST tax math, commission slips, scheduling buffers, loyalty accruals, voucher eligibility, franchise royalties, NPS detractor queues, acid-mantle pH safety, bridal 25/50/25 quotes, and accent-normalized inverted search.
- **`src/security/` & `src/auth/`** — HTML/CSV formula XSS sanitizers, prototype-pollution-safe JSON parsing, storage schema validators, WebCrypto PBKDF2 PIN hashing, and multi-branch session vault lockout.
- **`src/pwa/`, `src/perf/`, `src/workers/`** — Web app manifest, cache-first app-shell service worker, offline bookings vault, connectivity monitor, install prompt cooldown controller, bounded LRU cache, object pool, priority task scheduler, and typed analytics worker protocol/client.
- **`src/a11y/` & `src/i18n/`** — WCAG contrast ratio calculator, ARIA live region announcer, modal focus trap, keyboard shortcut registry, persisted accessibility preferences, EN/KN/HI translation dictionaries, and multi-currency/date formatters.
- **`server/`** — Lightweight Node.js REST API (`server/apiServer.mjs`, `server/securityMiddleware.mjs`, `server/index.mjs`) on port `8787` featuring sliding-window rate limiting, security headers, and 18% GST anti-tamper validation.

## Persistence Strategy
The frontend runs seamlessly offline-first via `localStorage` and React context/state. When the optional REST API is running (`npm run api`), `src/api/auraClient.ts` synchronizes mutations with retry/timeout controls and an offline queue flush.
