import { describe, expect, it, vi } from 'vitest';
import {
  isInstallDismissedRecently,
  PwaInstallPromptController,
  type BeforeInstallPromptEventLike,
} from '../src/pwa/installPrompt';
import { installMockStorage } from './mockStorage';

function makePromptEvent(outcome: 'accepted' | 'dismissed'): BeforeInstallPromptEventLike {
  const ev = new Event('beforeinstallprompt', { cancelable: true }) as BeforeInstallPromptEventLike;
  ev.prompt = vi.fn().mockResolvedValue(undefined);
  ev.userChoice = Promise.resolve({ outcome, platform: 'web' });
  return ev;
}

describe('PwaInstallPromptController', () => {
  it('captures beforeinstallprompt and records dismissal cooldown', async () => {
    const storage = installMockStorage();
    const controller = new PwaInstallPromptController(storage);
    const transitions: string[] = [];
    controller.subscribe((s) => transitions.push(s));

    const ev = makePromptEvent('dismissed');
    window.dispatchEvent(ev);
    expect(ev.defaultPrevented).toBe(true);
    expect(controller.canPrompt()).toBe(true);

    const now = Date.now();
    const outcome = await controller.promptInstall(now);
    expect(outcome).toBe('dismissed');
    expect(isInstallDismissedRecently(storage, now + 1000)).toBe(true);
    expect(isInstallDismissedRecently(storage, now + 8 * 24 * 60 * 60 * 1000)).toBe(false);
    expect(transitions).toEqual(['available', 'dismissed']);
    controller.dispose();
  });

  it('clears deferred prompt on accept and reacts to appinstalled', async () => {
    const storage = installMockStorage();
    const controller = new PwaInstallPromptController(storage);

    window.dispatchEvent(makePromptEvent('accepted'));
    expect(await controller.promptInstall()).toBe('accepted');
    expect(await controller.promptInstall()).toBe('unavailable');

    window.dispatchEvent(new Event('appinstalled'));
    expect(controller.getStatus()).toBe('installed');
    controller.dispose();
  });
});
