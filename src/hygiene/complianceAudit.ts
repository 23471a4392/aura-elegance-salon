import type { BioHazardWasteBatch, ChemicalMsdsRecord } from '../data/msdsSafetyData';

export interface AutoclaveReading {
  batchNumber: string;
  temperatureCelsius: number;
  pressureBar: number;
  durationMinutes: number;
  biologicalSporePassed: boolean;
}

export interface ComplianceIssue {
  severity: 'critical' | 'warning';
  code: string;
  referenceId: string;
  message: string;
}

export interface HygieneAuditSummary {
  compliant: boolean;
  autoclavePassCount: number;
  autoclaveFailCount: number;
  highHazardChemicalsCount: number;
  totalBiohazardWeightKg: number;
  issues: ComplianceIssue[];
}

const MIN_AUTOCLAVE_TEMP_C = 134;
const MIN_AUTOCLAVE_PRESSURE_BAR = 2.1;
const MIN_AUTOCLAVE_DURATION_MIN = 3;

export function isAutoclaveCycleCompliant(reading: AutoclaveReading): boolean {
  return (
    reading.temperatureCelsius >= MIN_AUTOCLAVE_TEMP_C &&
    reading.pressureBar >= MIN_AUTOCLAVE_PRESSURE_BAR &&
    reading.durationMinutes >= MIN_AUTOCLAVE_DURATION_MIN &&
    reading.biologicalSporePassed
  );
}

export function auditHygieneAndSafety(
  msdsRecords: ChemicalMsdsRecord[],
  wasteBatches: BioHazardWasteBatch[],
  autoclaveReadings: AutoclaveReading[]
): HygieneAuditSummary {
  const issues: ComplianceIssue[] = [];
  let autoclavePassCount = 0;
  let autoclaveFailCount = 0;
  let highHazardChemicalsCount = 0;
  let totalBiohazardWeightKg = 0;

  for (const reading of autoclaveReadings) {
    if (isAutoclaveCycleCompliant(reading)) {
      autoclavePassCount++;
    } else {
      autoclaveFailCount++;
      issues.push({
        severity: 'critical',
        code: 'AUTOCLAVE_BELOW_SPEC',
        referenceId: reading.batchNumber,
        message: `Batch ${reading.batchNumber} failed Class-B threshold (>=134°C, >=2.1 bar, >=3m, spore pass).`,
      });
    }
  }

  for (const sheet of msdsRecords) {
    if (sheet.nfpaRating.health >= 3 || sheet.nfpaRating.instability >= 2) {
      highHazardChemicalsCount++;
    }
    if (sheet.ppeMandatory.length === 0) {
      issues.push({
        severity: 'critical',
        code: 'MSDS_MISSING_PPE',
        referenceId: sheet.sheetId,
        message: `Chemical sheet ${sheet.sheetId} has no mandatory PPE guidance.`,
      });
    }
    if (!sheet.casNumber.trim()) {
      issues.push({
        severity: 'warning',
        code: 'MSDS_MISSING_CAS',
        referenceId: sheet.sheetId,
        message: `Chemical sheet ${sheet.sheetId} is missing CAS registry number.`,
      });
    }
  }

  for (const batch of wasteBatches) {
    if (Number.isFinite(batch.weightKg) && batch.weightKg > 0) {
      totalBiohazardWeightKg += batch.weightKg;
    }
    if (!batch.barcodedSealTag.trim() || !batch.manifestChainOfCustodyHash.trim()) {
      issues.push({
        severity: 'critical',
        code: 'WASTE_CHAIN_OF_CUSTODY_INCOMPLETE',
        referenceId: batch.manifestId,
        message: `Biohazard manifest ${batch.manifestId} is missing seal tag or custody hash.`,
      });
    }
  }

  return {
    compliant: !issues.some((i) => i.severity === 'critical'),
    autoclavePassCount,
    autoclaveFailCount,
    highHazardChemicalsCount,
    totalBiohazardWeightKg: Math.round(totalBiohazardWeightKg * 100) / 100,
    issues,
  };
}
