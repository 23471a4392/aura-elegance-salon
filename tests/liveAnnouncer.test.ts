import { describe, expect, it } from 'vitest';
import { LiveRegionAnnouncer } from '../src/a11y/liveAnnouncer';

describe('ARIA Live Region Announcer', () => {
  it('creates polite and assertive sr-only regions and tracks announcements', () => {
    const announcer = new LiveRegionAnnouncer('test-aura-live');
    announcer.announce('Appointment confirmed for 3:00 PM', 'polite');
    announcer.announce('Patch test required before laser session', 'assertive');
    expect(document.getElementById('test-aura-live-polite')?.getAttribute('aria-live')).toBe('polite');
    expect(document.getElementById('test-aura-live-assertive')?.getAttribute('role')).toBe('alert');
    expect(announcer.getHistory().length).toBe(2);
  });
});
