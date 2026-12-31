// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { MASTER_ACADEMY_COURSES, SPECIALIST_SKILL_DOSSIERS } from '../src/data/academyData';
import { MASTER_ACOUSTIC_ZONES, MASTER_SILK_CARPETS } from '../src/data/acousticsData';

describe('academy and acoustics catalogs', () => {
  it('validates academy courses and specialist CEU dossiers', () => {
    expect(MASTER_ACADEMY_COURSES.length).toBeGreaterThan(0);
    const ids = new Set(MASTER_ACADEMY_COURSES.map((c) => c.id));
    expect(ids.size).toBe(MASTER_ACADEMY_COURSES.length);
    for (const c of MASTER_ACADEMY_COURSES) {
      expect(c.courseCode).toMatch(/^ACAD-/);
      expect(c.durationHours).toBeGreaterThan(0);
      expect(c.ceuCredits).toBeGreaterThan(0);
      expect(c.skillsAcquired.length).toBeGreaterThan(0);
    }
    for (const d of SPECIALIST_SKILL_DOSSIERS) {
      expect(d.staffId).toBeTruthy();
      expect(d.totalCeuHoursCompleted).toBeGreaterThanOrEqual(0);
      for (const cert of d.completedCertifications) {
        expect(cert.scorePercent).toBeGreaterThanOrEqual(0);
        expect(cert.scorePercent).toBeLessThanOrEqual(100);
      }
    }
  });

  it('validates acoustic decibel limits and silk carpet inventory', () => {
    expect(MASTER_ACOUSTIC_ZONES.length).toBeGreaterThan(0);
    for (const z of MASTER_ACOUSTIC_ZONES) {
      expect(z.currentDecibelDb).toBeGreaterThan(0);
      expect(z.currentDecibelDb).toBeLessThanOrEqual(z.targetMaxDbLimit + 20);
      expect(z.reverberationTimeRt60Seconds).toBeGreaterThan(0);
    }
    for (const rug of MASTER_SILK_CARPETS) {
      expect(rug.carpetTag).toMatch(/^RUG-/);
      expect(rug.lastDryEnzymeCareDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });
});
