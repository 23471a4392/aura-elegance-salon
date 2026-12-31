// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { COMPREHENSIVE_ATTENDANCE_HISTORY } from '../src/data/attendanceRosterData';
import { MASTER_STAFF_MEMBERS } from '../src/data/staffData';

describe('staff and attendance catalogs', () => {
  it('validates staff profiles, salaries, commission slabs, and emails', () => {
    const ids = new Set(MASTER_STAFF_MEMBERS.map((s) => s.id));
    expect(ids.size).toBe(MASTER_STAFF_MEMBERS.length);
    for (const s of MASTER_STAFF_MEMBERS) {
      expect(s.email).toContain('@');
      expect(s.baseMonthlySalaryINR).toBeGreaterThan(0);
      expect(s.commissionRatePercentage).toBeGreaterThanOrEqual(0);
      expect(s.workingDays.length).toBeGreaterThan(0);
    }
  });

  it('validates attendance roster records reference real staff IDs', () => {
    const staffIds = new Set(MASTER_STAFF_MEMBERS.map((s) => s.id));
    expect(COMPREHENSIVE_ATTENDANCE_HISTORY.length).toBeGreaterThan(0);
    for (const rec of COMPREHENSIVE_ATTENDANCE_HISTORY) {
      expect(rec.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(rec.durationHours).toBeGreaterThanOrEqual(0);
      expect(rec.staffId).toBeTruthy();
      if (rec.role === 'beautician') {
        expect(staffIds.has(rec.staffId)).toBe(true);
      }
    }
  });
});
