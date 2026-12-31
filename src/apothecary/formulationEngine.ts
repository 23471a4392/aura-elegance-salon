import type { CompoundedMasquePot, RawApothecaryBotanical } from '../data/apothecaryData';

export function isAcidMantlePhSafe(ph: number): boolean {
  return Number.isFinite(ph) && ph >= 4.2 && ph <= 5.5;
}

export function computeBatchShelfLifeDays(botanicals: RawApothecaryBotanical[]): number {
  if (botanicals.length === 0) return 0;
  return Math.min(...botanicals.map((b) => Math.max(1, b.freshRefrigeratedShelfLifeDays)));
}

export function isCompoundedBatchExpired(
  pot: CompoundedMasquePot,
  nowIso = new Date().toISOString()
): boolean {
  return new Date(pot.shelfLifeExpiresAt).getTime() <= new Date(nowIso).getTime();
}

export function validateMasqueFormula(ph: number, botanicals: RawApothecaryBotanical[]): {
  safeToApply: boolean;
  shelfLifeDays: number;
  warnings: string[];
} {
  const warnings: string[] = [];
  if (!isAcidMantlePhSafe(ph)) {
    warnings.push(`Measured pH ${ph} falls outside acid-mantle safe range (4.2 - 5.5).`);
  }
  if (botanicals.length === 0) {
    warnings.push('No active botanical ingredients selected.');
  }
  return {
    safeToApply: warnings.length === 0,
    shelfLifeDays: computeBatchShelfLifeDays(botanicals),
    warnings,
  };
}
