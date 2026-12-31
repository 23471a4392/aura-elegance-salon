// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { SAMPLE_DETAILED_FEEDBACKS } from '../src/data/sentimentData';
import { SAMPLE_DERMAL_TIMELINES } from '../src/data/skinAgeingData';

describe('sentiment and skin ageing catalogs', () => {
  it('validates NPS polarity mapping and 1-5 rating dimensions', () => {
    for (const f of SAMPLE_DETAILED_FEEDBACKS) {
      expect(f.npsScore).toBeGreaterThanOrEqual(0);
      expect(f.npsScore).toBeLessThanOrEqual(10);
      if (f.npsScore >= 9) expect(f.sentimentPolarity).toBe('promoter');
      else if (f.npsScore >= 7) expect(f.sentimentPolarity).toBe('passive');
      else expect(f.sentimentPolarity).toBe('detractor');

      for (const r of [
        f.ratingArtistry,
        f.ratingAmbiance,
        f.ratingCleanliness,
        f.ratingHospitality,
        f.ratingValueForMoney,
      ]) {
        expect(r).toBeGreaterThanOrEqual(1);
        expect(r).toBeLessThanOrEqual(5);
      }
    }
  });

  it('validates chronological dermal milestone progression', () => {
    for (const t of SAMPLE_DERMAL_TIMELINES) {
      expect(t.milestoneScans.length).toBeGreaterThan(1);
      for (let i = 1; i < t.milestoneScans.length; i++) {
        expect(t.milestoneScans[i].milestoneDay).toBeGreaterThan(
          t.milestoneScans[i - 1].milestoneDay
        );
      }
      const first = t.milestoneScans[0];
      const last = t.milestoneScans[t.milestoneScans.length - 1];
      expect(last.collagenDensityScore).toBeGreaterThan(first.collagenDensityScore);
    }
  });
});
