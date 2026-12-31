# Aura Elegance — API & Security Architecture

## Authentication & Session Vault
- **`src/security/authCrypto.ts`**: Salted `PBKDF2-SHA256` (100,000 iterations) staff PIN hashing via WebCrypto, constant-time digest comparison, and CSPRNG session tokens.
- **`src/auth/sessionVault.ts`**: Multi-branch role-scoped session vault enforcing a 5-attempt lockout (15-minute cooldown) and 8-hour TTL.

## Client Sanitization & Storage Integrity
- **`src/security/sanitizer.ts`**: HTML escaping (`escapeHtml`), CSV formula-injection neutralization (`sanitizeCsvCell`), prototype-pollution-safe `safeJsonParse()`, and FNV-1a integrity checksums.
- **`src/security/storageValidators.ts`**: Runtime schema checks for invoice, appointment, and customer records wrapped in tamper-evident signed envelopes.
- **`src/utils/exportUtils.ts`**: Applies `sanitizeCsvCell()` to CSV downloads and `escapeHtml()` to printable tax invoices.

## Zero-Dependency REST API (`server/index.mjs`)
Runs on `http://127.0.0.1:8787` (`npm run api`) with sliding-window rate limiting, HTTP security headers, and server-side GST anti-tamper validation:
- `GET /api/health` — Service readiness & counts
- `GET /api/branches` — 5 Bengaluru luxury hubs
- `GET /api/appointments?branchId=...` — Appointment ledger
- `POST /api/appointments` — Create booking
- `GET /api/invoices` — Tax invoice ledger
- `POST /api/invoices` — Submit GST-verified invoice (rejects tampered tax totals with HTTP `422`)
- `GET /api/metrics` — Aggregated revenue and GST metrics
- `GET /api/backup` — JSON backup snapshot
