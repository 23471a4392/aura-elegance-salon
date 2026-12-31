export type LivePoliteness = 'polite' | 'assertive';

export class LiveRegionAnnouncer {
  private history: Array<{ message: string; politeness: LivePoliteness; timestamp: number }> = [];
  private regionId: string;

  constructor(regionId = 'aura-a11y-live-region') {
    this.regionId = regionId;
  }

  announce(message: string, politeness: LivePoliteness = 'polite'): void {
    const clean = message.trim();
    if (!clean) return;
    this.history.push({ message: clean, politeness, timestamp: Date.now() });

    if (typeof document !== 'undefined') {
      const id = `${this.regionId}-${politeness}`;
      let el = document.getElementById(id);
      if (!el) {
        el = document.createElement('div');
        el.id = id;
        el.setAttribute('aria-live', politeness);
        el.setAttribute('role', politeness === 'assertive' ? 'alert' : 'status');
        el.className = 'sr-only';
        document.body.appendChild(el);
      }
      el.textContent = clean;
    }
  }

  getHistory() {
    return [...this.history];
  }
}
