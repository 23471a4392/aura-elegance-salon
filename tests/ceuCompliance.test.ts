// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { SPECIALIST_SKILL_DOSSIERS } from '../src/data/academyData';
import { auditSpecialistCertifications, getMasteryTierForHours } from '../src/academy/ceuCompliance';

describe('Artistry Academy CEU & Certification Compliance', () => {
  it('flags expiring and expired certifications and assigns mastery tiers', () => {
    const kavita = auditSpecialistCertifications(SPECIALIST_SKILL_DOSSIERS[0], '2026-12-31', 90);
    expect(kavita.isCompliant).toBe(true);
    expect(kavita.expiringSoonCertifications).toContain('ACAD-BAL-201');

    const overdue = auditSpecialistCertifications(SPECIALIST_SKILL_DOSSIERS[1], '2028-01-01');
    expect(overdue.isCompliant).toBe(false);
    expect(overdue.expiredCertifications).toContain('ACAD-BAL-201');

    expect(getMasteryTierForHours(80)).toBe('Creative Director');
    expect(getMasteryTierForHours(40)).toBe('Senior Artisan');
    expect(getMasteryTierForHours(10)).toBe('Apprentice Specialist');
  });
});
