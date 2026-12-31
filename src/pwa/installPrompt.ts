export interface BeforeInstallPromptEventLike extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

export type InstallPromptStatus = 'idle' | 'available' | 'accepted' | 'dismissed' | 'installed';

const DISMISS_STORAGE_KEY = 'aura_pwa_install_dismissed_at';
const DEFAULT_COOLDOWN_MS = 7 * 24 * 60 * 60 * 1000;

export function isInstallDismissedRecently(
  storage: Pick<Storage, 'getItem'>,
  now = Date.now(),
  cooldownMs = DEFAULT_COOLDOWN_MS
): boolean {
  const raw = storage.getItem(DISMISS_STORAGE_KEY);
  if (!raw) return false;
  const dismissedAt = Number(raw);
  if (!Number.isFinite(dismissedAt) || dismissedAt <= 0) return false;
  return now - dismissedAt < cooldownMs;
}

export class PwaInstallPromptController {
  private deferredEvent: BeforeInstallPromptEventLike | null = null;
  private status: InstallPromptStatus = 'idle';
  private listeners = new Set<(status: InstallPromptStatus) => void>();
  private readonly storage?: Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;

  private readonly onBeforeInstallPrompt = (event: Event) => {
    const promptEvent = event as BeforeInstallPromptEventLike;
    if (typeof promptEvent.prompt !== 'function') return;
    if (this.storage && isInstallDismissedRecently(this.storage)) return;
    event.preventDefault();
    this.deferredEvent = promptEvent;
    this.setStatus('available');
  };

  private readonly onAppInstalled = () => {
    this.deferredEvent = null;
    this.storage?.removeItem(DISMISS_STORAGE_KEY);
    this.setStatus('installed');
  };

  constructor(storage?: Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>) {
    this.storage = storage ?? (typeof localStorage !== 'undefined' ? localStorage : undefined);
    if (typeof window !== 'undefined') {
      window.addEventListener('beforeinstallprompt', this.onBeforeInstallPrompt);
      window.addEventListener('appinstalled', this.onAppInstalled);
    }
  }

  private setStatus(next: InstallPromptStatus): void {
    if (this.status === next) return;
    this.status = next;
    this.listeners.forEach((cb) => cb(next));
  }

  getStatus(): InstallPromptStatus {
    return this.status;
  }

  canPrompt(): boolean {
    return this.deferredEvent !== null;
  }

  subscribe(listener: (status: InstallPromptStatus) => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  async promptInstall(now = Date.now()): Promise<'accepted' | 'dismissed' | 'unavailable'> {
    if (!this.deferredEvent) return 'unavailable';
    const current = this.deferredEvent;
    this.deferredEvent = null;
    await current.prompt();
    const choice = await current.userChoice;
    if (choice.outcome === 'accepted') {
      this.storage?.removeItem(DISMISS_STORAGE_KEY);
      this.setStatus('accepted');
      return 'accepted';
    }
    this.storage?.setItem(DISMISS_STORAGE_KEY, String(now));
    this.setStatus('dismissed');
    return 'dismissed';
  }

  dispose(): void {
    this.listeners.clear();
    if (typeof window !== 'undefined') {
      window.removeEventListener('beforeinstallprompt', this.onBeforeInstallPrompt);
      window.removeEventListener('appinstalled', this.onAppInstalled);
    }
  }
}
