import type { SalonBranchDetailed } from '../types/branch';

export interface NetworkCapacitySummary {
  branchCount: number;
  totalStylingChairs: number;
  totalPrivateSuites: number;
  operationalSuites: number;
  suiteOperationalPct: number;
  localities: string[];
}

export function computeBranchNetworkCapacity(branches: SalonBranchDetailed[]): NetworkCapacitySummary {
  let totalStylingChairs = 0;
  let totalPrivateSuites = 0;
  let operationalSuites = 0;
  const localities: string[] = [];

  for (const branch of branches) {
    totalStylingChairs += branch.totalStylingChairs;
    totalPrivateSuites += branch.totalPrivateSuites;
    localities.push(branch.locality);
    for (const suite of branch.suites ?? []) {
      if (suite.isOperational) operationalSuites += 1;
    }
  }

  const listedSuites = branches.reduce((sum, b) => sum + (b.suites?.length ?? 0), 0);
  return {
    branchCount: branches.length,
    totalStylingChairs,
    totalPrivateSuites,
    operationalSuites,
    suiteOperationalPct: listedSuites > 0 ? Math.round((operationalSuites / listedSuites) * 100) : 100,
    localities,
  };
}

export function findBranchByLocality(
  branches: SalonBranchDetailed[],
  localityQuery: string
): SalonBranchDetailed | undefined {
  const q = localityQuery.toLowerCase().trim();
  if (!q) return undefined;
  return branches.find(
    (b) => b.locality.toLowerCase().includes(q) || b.name.toLowerCase().includes(q)
  );
}
