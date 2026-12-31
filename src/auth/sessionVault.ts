import { generateSessionToken, hashStaffPin, verifyStaffPin, type HashedPinRecord } from '../security/authCrypto';

export interface VaultProfileEntry {
  profileId: string;
  displayName: string;
  role: 'customer' | 'beautician' | 'receptionist' | 'manager' | 'ceo' | 'hygiene';
  branchId: string;
  pinHash?: HashedPinRecord;
  failedAttempts: number;
  lockedUntilMs: number;
}

export interface ActiveSession {
  token: string;
  profileId: string;
  role: VaultProfileEntry['role'];
  branchId: string;
  issuedAtMs: number;
  expiresAtMs: number;
}

const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_MS = 15 * 60 * 1000;
const SESSION_TTL_MS = 8 * 60 * 60 * 1000;

export class SalonSessionVault {
  private profiles = new Map<string, VaultProfileEntry>();
  private activeSession: ActiveSession | null = null;

  async registerProfile(input: {
    profileId: string;
    displayName: string;
    role: VaultProfileEntry['role'];
    branchId: string;
    pin?: string;
    iterations?: number;
  }): Promise<VaultProfileEntry> {
    const entry: VaultProfileEntry = {
      profileId: input.profileId,
      displayName: input.displayName.trim(),
      role: input.role,
      branchId: input.branchId,
      pinHash: input.pin ? await hashStaffPin(input.pin, undefined, input.iterations) : undefined,
      failedAttempts: 0,
      lockedUntilMs: 0,
    };
    this.profiles.set(entry.profileId, entry);
    return entry;
  }

  listProfiles(): VaultProfileEntry[] {
    return Array.from(this.profiles.values()).map((p) => ({ ...p }));
  }

  async unlockAndCreateSession(
    profileId: string,
    pin?: string,
    nowMs = Date.now()
  ): Promise<{ ok: boolean; session?: ActiveSession; error?: string; locked?: boolean }> {
    const profile = this.profiles.get(profileId);
    if (!profile) {
      return { ok: false, error: 'Profile not found in Aura Elegance vault.' };
    }
    if (profile.lockedUntilMs > nowMs) {
      return { ok: false, locked: true, error: 'Profile temporarily locked after repeated invalid PIN attempts.' };
    }
    if (profile.pinHash) {
      const valid = await verifyStaffPin(pin ?? '', profile.pinHash);
      if (!valid) {
        profile.failedAttempts += 1;
        if (profile.failedAttempts >= MAX_FAILED_ATTEMPTS) {
          profile.lockedUntilMs = nowMs + LOCKOUT_MS;
          profile.failedAttempts = 0;
          return { ok: false, locked: true, error: 'Too many invalid attempts. Locked for 15 minutes.' };
        }
        return {
          ok: false,
          error: `Invalid PIN (${MAX_FAILED_ATTEMPTS - profile.failedAttempts} attempts remaining).`,
        };
      }
    }

    profile.failedAttempts = 0;
    profile.lockedUntilMs = 0;
    const session: ActiveSession = {
      token: generateSessionToken(24),
      profileId: profile.profileId,
      role: profile.role,
      branchId: profile.branchId,
      issuedAtMs: nowMs,
      expiresAtMs: nowMs + SESSION_TTL_MS,
    };
    this.activeSession = session;
    return { ok: true, session };
  }

  getActiveSession(nowMs = Date.now()): ActiveSession | null {
    if (!this.activeSession) return null;
    if (nowMs >= this.activeSession.expiresAtMs) {
      this.activeSession = null;
      return null;
    }
    return this.activeSession;
  }

  logout(): void {
    this.activeSession = null;
  }
}
