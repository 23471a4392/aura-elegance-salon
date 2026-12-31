import type { SpecialistSkillDossier } from '../data/academyData';

export interface CertificationAuditResult {
  staffId: string;
  staffName: string;
  masteryTier: SpecialistSkillDossier['masteryTier'];
  totalCeuHours: number;
  expiredCertifications: string[];
  expiringSoonCertifications: string[];
  isCompliant: boolean;
}

export function auditSpecialistCertifications(
  dossier: SpecialistSkillDossier,
  referenceDateIso = '2026-12-31',
  warningDays = 60
): CertificationAuditResult {
  const refMs = new Date(referenceDateIso).getTime();
  const warnMs = warningDays * 24 * 60 * 60 * 1000;
  const expiredCertifications: string[] = [];
  const expiringSoonCertifications: string[] = [];

  for (const cert of dossier.completedCertifications) {
    const validMs = new Date(cert.validUntilDate).getTime();
    if (validMs < refMs) expiredCertifications.push(cert.courseCode);
    else if (validMs - refMs <= warnMs) expiringSoonCertifications.push(cert.courseCode);
  }

  return {
    staffId: dossier.staffId,
    staffName: dossier.staffName,
    masteryTier: dossier.masteryTier,
    totalCeuHours: dossier.totalCeuHoursCompleted,
    expiredCertifications,
    expiringSoonCertifications,
    isCompliant: expiredCertifications.length === 0,
  };
}

export function getMasteryTierForHours(hours: number): SpecialistSkillDossier['masteryTier'] {
  if (hours >= 65) return 'Creative Director';
  if (hours >= 35) return 'Senior Artisan';
  return 'Apprentice Specialist';
}
