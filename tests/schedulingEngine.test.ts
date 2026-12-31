// @vitest-environment node
import { describe, expect, it } from 'vitest';
import {
  checkIntervalOverlap,
  generateDayTimeSlots,
  minutesToTimeString,
  timeStringToMinutes,
} from '../src/utils/schedulingEngine';

describe('Salon Scheduling & Sanitization Buffer Engine', () => {
  it('converts 12-hour strings and minutes bidirectionally', () => {
    expect(timeStringToMinutes('12:00 AM')).toBe(0);
    expect(timeStringToMinutes('09:30 AM')).toBe(570);
    expect(timeStringToMinutes('12:00 PM')).toBe(720);
    expect(timeStringToMinutes('07:45 PM')).toBe(1185);
    expect(minutesToTimeString(570)).toBe('09:30 AM');
    expect(minutesToTimeString(1185)).toBe('07:45 PM');
  });

  it('generates salon slots and enforces 10-minute sanitization buffer on overlaps', () => {
    const slots = generateDayTimeSlots(30);
    expect(slots.length).toBeGreaterThan(20);
    expect(slots.some((s) => s.isPeakHour)).toBe(true);

    // Existing booking 10:00 - 11:00 (600..660), buffer until 11:10 (670)
    expect(checkIntervalOverlap(665, 720, 600, 660, true)).toBe(true);
    expect(checkIntervalOverlap(665, 720, 600, 660, false)).toBe(false);
    expect(checkIntervalOverlap(670, 720, 600, 660, true)).toBe(false);
  });
});
