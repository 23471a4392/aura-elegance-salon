const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

export function getFocusableElements(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
    (el) => el.getAttribute('aria-hidden') !== 'true' && !el.hasAttribute('disabled')
  );
}

export function trapFocusKeydown(
  container: HTMLElement,
  event: KeyboardEvent,
  onEscape?: () => void
): boolean {
  if (event.key === 'Escape') {
    onEscape?.();
    return true;
  }
  if (event.key !== 'Tab') return false;

  const focusables = getFocusableElements(container);
  if (focusables.length === 0) {
    event.preventDefault();
    return true;
  }

  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  const active = document.activeElement as HTMLElement | null;

  if (event.shiftKey) {
    if (!active || active === first || !container.contains(active)) {
      event.preventDefault();
      last.focus();
      return true;
    }
    return false;
  }

  if (!active || active === last || !container.contains(active)) {
    event.preventDefault();
    first.focus();
    return true;
  }
  return false;
}

export function createFocusTrap(container: HTMLElement, onEscape?: () => void): () => void {
  const previouslyFocused = document.activeElement as HTMLElement | null;
  const initialFocusables = getFocusableElements(container);
  if (initialFocusables.length > 0) {
    initialFocusables[0].focus();
  }

  const handleKeydown = (event: KeyboardEvent) => {
    trapFocusKeydown(container, event, onEscape);
  };

  container.addEventListener('keydown', handleKeydown);
  return () => {
    container.removeEventListener('keydown', handleKeydown);
    previouslyFocused?.focus?.();
  };
}
