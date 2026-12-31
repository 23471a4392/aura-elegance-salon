// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { exportToCsvString } from '../src/utils/exportUtils';

describe('CSV Export Formula-Injection Defense', () => {
  it('neutralizes formula prefixes while producing RFC-4180 CRLF rows', () => {
    const csv = exportToCsvString(
      [
        { client: '=SUM(A1:A9)', service: 'French "Balayage"', amount: 6500 },
        { client: 'Ananya', service: '+Free Peel', amount: 0 },
      ],
      [
        { key: 'client', header: 'Client Name' },
        { key: 'service', header: 'Service' },
        { key: 'amount', header: 'Amount (INR)' },
      ]
    );
    const lines = csv.split('\r\n');
    expect(lines.length).toBe(3);
    expect(lines[1]).toContain('"\'=SUM(A1:A9)"');
    expect(lines[1]).toContain('"French ""Balayage"""');
    expect(lines[2]).toContain('"\'+Free Peel"');
    expect(exportToCsvString([], [])).toBe('');
  });
});
