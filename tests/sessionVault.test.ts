// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { SalonSessionVault } from '../src/auth/sessionVault';

describe('Multi-Branch Salon Session Vault & Lockout Protection', () => {
  it('locks profile after 5 invalid PINs and expires sessions cleanly after TTL', async () => {
    const vault = new SalonSessionVault();
    await vault.registerProfile({
      profileId: 'user-mgr1',
      displayName: 'Rajesh Kumar',
      role: 'manager',
      branchId: 'branch-indiranagar',
      pin: '2580',
      iterations: 1000,
    });

    for (let i = 0; i < 4; i++) {
      const res = await vault.unlockAndCreateSession('user-mgr1', '9999', 1000);
      expect(res.ok).toBe(false);
      expect(res.locked).toBeFalsy();
    }
    const fifth = await vault.unlockAndCreateSession('user-mgr1', '9999', 1000);
    expect(fifth.locked).toBe(true);

    // Still locked 5 min later
    expect((await vault.unlockAndCreateSession('user-mgr1', '2580', 1000 + 5 * 60_000)).locked).toBe(true);

    // Unlocks cleanly after 16 min
    const unlocked = await vault.unlockAndCreateSession('user-mgr1', '2580', 1000 + 16 * 60_000);
    expect(unlocked.ok).toBe(true);
    expect(vault.getActiveSession(1000 + 16 * 60_000)?.role).toBe('manager');
    // Expired after 9 hours
    expect(vault.getActiveSession(1000 + 10 * 60 * 60_000)).toBeNull();
  });
});
