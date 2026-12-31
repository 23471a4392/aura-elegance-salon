# Aura Elegance — Deployment Guide

## Local Development
- **Frontend (Vite):** `npm run dev` → `http://localhost:5180/` (strictly pinned in `vite.config.ts` and `package.json`).
- **REST API (Node.js):** `npm run api` → `http://localhost:8787/` (`/api/health`, `/api/branches`, `/api/appointments`, `/api/invoices`, `/api/metrics`, `/api/backup`).
- **Production Preview:** `npm run build && npm run preview` → `http://localhost:5180/`.

## Docker & Compose
The repository includes a multi-stage `Dockerfile` (Node 22 Alpine builder → Nginx 1.27 Alpine runtime), hardened `nginx.conf` (gzip, immutable `/assets/`, SPA fallback, CSP/security headers), and `docker-compose.yml`:
```bash
docker compose up --build -d
```
- Web frontend is exposed on port **`5180`** (mapped to container port `80`).
- Local API backend is exposed on port **`8787`**.

## Makefile Targets
```bash
make install     # Install npm dependencies
make dev         # Start Vite dev server on 5180
make api         # Start local REST API on 8787
make test        # Run Vitest test suite
make typecheck   # Run TypeScript check
make build       # Build dist/ bundle
make ci          # Full typecheck + test + build gate
```

## CI Workflow Template
A ready-to-enable GitHub Actions CI workflow template is stored at `docs/ci.yml.example`. To activate it on GitHub, copy it to `.github/workflows/ci.yml` using a token with the `workflow` OAuth scope.
