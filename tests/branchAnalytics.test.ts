// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { LUXURY_BRANCHES } from '../src/data/branchesData';
import {
  computeBranchNetworkCapacity,
  findBranchByLocality,
} from '../src/analytics/branchAnalytics';

describe('Multi-Branch Network Capacity Analytics', () => {
  it('aggregates chairs, private suites, and operational rates across 5 Bengaluru hubs', () => {
    const summary = computeBranchNetworkCapacity(LUXURY_BRANCHES);
    expect(summary.branchCount).toBe(5);
    expect(summary.totalStylingChairs).toBeGreaterThan(20);
    expect(summary.suiteOperationalPct).toBeGreaterThan(0);
    expect(findBranchByLocality(LUXURY_BRANCHES, 'Indiranagar')?.code).toBe('BLR-IND-01');
  });
});
