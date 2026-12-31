import { describe, expect, it, vi, afterEach } from 'vitest';
import {
  classifyConnectivity,
  ConnectivityMonitor,
  getConnectivitySnapshot,
} from '../src/pwa/connectivityMonitor';

afterEach(() => {
  vi.restoreAllMocks();
  Object.defineProperty(navigator, 'onLine', { configurable: true, value: true });
});

describe('connectivityMonitor', () => {
  it('classifies offline, slow, and online states accurately', () => {
    expect(classifyConnectivity(false, '4g', 40)).toBe('offline');
    expect(classifyConnectivity(true, 'slow-2g', 120)).toBe('slow');
    expect(classifyConnectivity(true, '2g', 120)).toBe('slow');
    expect(classifyConnectivity(true, '4g', 750)).toBe('slow');
    expect(classifyConnectivity(true, '4g', 55)).toBe('online');
  });

  it('notifies subscribers when browser fires offline and online events', () => {
    const monitor = new ConnectivityMonitor();
    const states: string[] = [];
    const unsubscribe = monitor.subscribe((snap) => states.push(snap.state));

    Object.defineProperty(navigator, 'onLine', { configurable: true, value: false });
    window.dispatchEvent(new Event('offline'));

    Object.defineProperty(navigator, 'onLine', { configurable: true, value: true });
    window.dispatchEvent(new Event('online'));

    unsubscribe();
    monitor.dispose();

    expect(states).toEqual(['offline', 'online']);
    expect(getConnectivitySnapshot().isOnline).toBe(true);
  });
});
