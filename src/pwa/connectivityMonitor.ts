export type ConnectivityState = 'online' | 'offline' | 'slow';

export interface ConnectivitySnapshot {
  state: ConnectivityState;
  isOnline: boolean;
  effectiveType?: string;
  downlinkMbps?: number;
  rttMs?: number;
  lastChangedAt: number;
}

type NetworkInformationLike = {
  effectiveType?: string;
  downlink?: number;
  rtt?: number;
  addEventListener?: (type: string, listener: () => void) => void;
  removeEventListener?: (type: string, listener: () => void) => void;
};

type NavigatorWithConnection = Navigator & {
  connection?: NetworkInformationLike;
};

function readNetworkInfo(): NetworkInformationLike | undefined {
  if (typeof navigator === 'undefined') return undefined;
  return (navigator as NavigatorWithConnection).connection;
}

export function classifyConnectivity(
  isOnline: boolean,
  effectiveType?: string,
  rttMs?: number
): ConnectivityState {
  if (!isOnline) return 'offline';
  if (effectiveType === 'slow-2g' || effectiveType === '2g') return 'slow';
  if (typeof rttMs === 'number' && Number.isFinite(rttMs) && rttMs >= 600) return 'slow';
  return 'online';
}

export function getConnectivitySnapshot(now = Date.now()): ConnectivitySnapshot {
  const isOnline = typeof navigator === 'undefined' ? true : navigator.onLine !== false;
  const conn = readNetworkInfo();
  const effectiveType = conn?.effectiveType;
  const downlinkMbps = typeof conn?.downlink === 'number' ? conn.downlink : undefined;
  const rttMs = typeof conn?.rtt === 'number' ? conn.rtt : undefined;

  return {
    state: classifyConnectivity(isOnline, effectiveType, rttMs),
    isOnline,
    effectiveType,
    downlinkMbps,
    rttMs,
    lastChangedAt: now,
  };
}

export class ConnectivityMonitor {
  private listeners = new Set<(snapshot: ConnectivitySnapshot) => void>();
  private current: ConnectivitySnapshot;
  private disposed = false;

  private readonly handleChange = () => {
    const next = getConnectivitySnapshot();
    const changed =
      next.state !== this.current.state ||
      next.isOnline !== this.current.isOnline ||
      next.effectiveType !== this.current.effectiveType;
    this.current = next;
    if (changed) {
      this.listeners.forEach((cb) => cb(next));
    }
  };

  constructor() {
    this.current = getConnectivitySnapshot();
    if (typeof window !== 'undefined') {
      window.addEventListener('online', this.handleChange);
      window.addEventListener('offline', this.handleChange);
    }
    readNetworkInfo()?.addEventListener?.('change', this.handleChange);
  }

  getSnapshot(): ConnectivitySnapshot {
    return this.current;
  }

  subscribe(listener: (snapshot: ConnectivitySnapshot) => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.listeners.clear();
    if (typeof window !== 'undefined') {
      window.removeEventListener('online', this.handleChange);
      window.removeEventListener('offline', this.handleChange);
    }
    readNetworkInfo()?.removeEventListener?.('change', this.handleChange);
  }
}
