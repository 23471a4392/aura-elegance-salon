import http from 'node:http';
import {
  SlidingWindowRateLimiter,
  buildSecurityHeaders,
  validateInvoiceSubmission,
} from './securityMiddleware.mjs';

const DEFAULT_BRANCHES = [
  { id: 'branch-indiranagar', name: 'Indiranagar 100ft Flagship', city: 'Bengaluru', gstin: '29AABCU9603R1ZM' },
  { id: 'branch-lavelle', name: 'Lavelle Road Sanctuary', city: 'Bengaluru', gstin: '29AABCU9603R1ZM' },
  { id: 'branch-whitefield', name: 'Whitefield Prestige Club', city: 'Bengaluru', gstin: '29AABCU9603R1ZM' },
  { id: 'branch-koramangala', name: 'Koramangala 80ft Club', city: 'Bengaluru', gstin: '29AABCU9603R1ZM' },
  { id: 'branch-sadashivanagar', name: 'Sadashivanagar Royal Villa', city: 'Bengaluru', gstin: '29AABCU9603R1ZM' },
];

function sendJson(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    ...buildSecurityHeaders(),
  });
  res.end(body);
}

function readJsonBody(req, maxBytes = 64 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > maxBytes) {
        reject(new Error('Payload too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error('Invalid JSON payload'));
      }
    });
    req.on('error', reject);
  });
}

export function createAuraApiServer(options = {}) {
  const limiter = new SlidingWindowRateLimiter(options.maxRequestsPerMin ?? 120, 60_000);
  const appointments = [...(options.seedAppointments ?? [])];
  const invoices = [...(options.seedInvoices ?? [])];

  return http.createServer(async (req, res) => {
    const clientIp = req.socket.remoteAddress || 'local';
    const rate = limiter.check(clientIp);
    if (!rate.allowed) {
      return sendJson(res, 429, { error: 'Rate limit exceeded', retryAfterMs: rate.retryAfterMs });
    }

    const url = new URL(req.url || '/', 'http://127.0.0.1');
    const path = url.pathname;
    const method = req.method || 'GET';

    try {
      if (method === 'GET' && path === '/api/health') {
        return sendJson(res, 200, {
          status: 'ok',
          service: 'aura-elegance-api',
          branchesCount: DEFAULT_BRANCHES.length,
          appointmentsCount: appointments.length,
          invoicesCount: invoices.length,
          timestamp: new Date().toISOString(),
        });
      }

      if (method === 'GET' && path === '/api/branches') {
        return sendJson(res, 200, { branches: DEFAULT_BRANCHES });
      }

      if (method === 'GET' && path === '/api/appointments') {
        const branchFilter = url.searchParams.get('branchId');
        const items = branchFilter
          ? appointments.filter((a) => a.branchId === branchFilter)
          : appointments;
        return sendJson(res, 200, { appointments: items });
      }

      if (method === 'POST' && path === '/api/appointments') {
        const body = await readJsonBody(req);
        if (!body.customerName || !body.serviceName || !body.appointmentDate || !body.branchId) {
          return sendJson(res, 400, { error: 'customerName, serviceName, appointmentDate, and branchId are required.' });
        }
        const created = {
          id: `apt-${Date.now()}-${appointments.length + 1}`,
          status: 'confirmed',
          createdAt: new Date().toISOString(),
          ...body,
        };
        appointments.push(created);
        return sendJson(res, 201, { appointment: created });
      }

      if (method === 'GET' && path === '/api/invoices') {
        return sendJson(res, 200, { invoices });
      }

      if (method === 'POST' && path === '/api/invoices') {
        const body = await readJsonBody(req);
        const check = validateInvoiceSubmission(body);
        if (!check.valid) {
          return sendJson(res, 422, { error: check.reason });
        }
        const created = {
          id: `inv-${Date.now()}-${invoices.length + 1}`,
          invoiceNumber: `AURA-2026-${String(invoices.length + 1).padStart(4, '0')}`,
          createdAt: new Date().toISOString(),
          ...body,
        };
        invoices.push(created);
        return sendJson(res, 201, { invoice: created });
      }

      if (method === 'GET' && path === '/api/metrics') {
        const grossRevenueINR = invoices.reduce((sum, inv) => sum + (Number(inv.grandTotalINR) || 0), 0);
        const gstCollectedINR = invoices.reduce((sum, inv) => sum + (Number(inv.gstAmountINR) || 0), 0);
        return sendJson(res, 200, {
          branches: DEFAULT_BRANCHES.length,
          appointments: appointments.length,
          invoices: invoices.length,
          grossRevenueINR,
          gstCollectedINR,
        });
      }

      if (method === 'GET' && path === '/api/backup') {
        return sendJson(res, 200, {
          exportedAt: new Date().toISOString(),
          branches: DEFAULT_BRANCHES,
          appointments,
          invoices,
        });
      }

      return sendJson(res, 404, { error: 'Endpoint not found', path });
    } catch (err) {
      return sendJson(res, 400, { error: err instanceof Error ? err.message : 'Bad request' });
    }
  });
}
