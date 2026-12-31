export interface KeyboardShortcutBinding {
  id: string;
  key: string;
  ctrl?: boolean;
  meta?: boolean;
  shift?: boolean;
  alt?: boolean;
  description: string;
  handler: (event: KeyboardEvent) => void;
}

export function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName.toLowerCase();
  return tag === 'input' || tag === 'textarea' || tag === 'select' || target.isContentEditable;
}

export function matchesShortcut(event: KeyboardEvent, binding: KeyboardShortcutBinding): boolean {
  if (event.key.toLowerCase() !== binding.key.toLowerCase()) return false;
  if (Boolean(binding.ctrl) !== event.ctrlKey) return false;
  if (Boolean(binding.meta) !== event.metaKey) return false;
  if (Boolean(binding.shift) !== event.shiftKey) return false;
  if (Boolean(binding.alt) !== event.altKey) return false;
  return true;
}

export class KeyboardShortcutRegistry {
  private readonly bindings = new Map<string, KeyboardShortcutBinding>();

  register(binding: KeyboardShortcutBinding): () => void {
    this.bindings.set(binding.id, binding);
    return () => {
      this.bindings.delete(binding.id);
    };
  }

  list(): Omit<KeyboardShortcutBinding, 'handler'>[] {
    return Array.from(this.bindings.values()).map(({ handler: _handler, ...meta }) => meta);
  }

  handleEvent(event: KeyboardEvent): boolean {
    if (isEditableTarget(event.target) && !event.ctrlKey && !event.metaKey && event.key !== 'Escape') {
      return false;
    }
    for (const binding of this.bindings.values()) {
      if (matchesShortcut(event, binding)) {
        event.preventDefault();
        binding.handler(event);
        return true;
      }
    }
    return false;
  }

  attach(target: Window | HTMLElement = window): () => void {
    const listener = (event: Event) => {
      this.handleEvent(event as KeyboardEvent);
    };
    target.addEventListener('keydown', listener);
    return () => {
      target.removeEventListener('keydown', listener);
    };
  }
}
