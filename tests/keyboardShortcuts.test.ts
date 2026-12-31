import { describe, expect, it, vi } from 'vitest';
import { KeyboardShortcutRegistry } from '../src/a11y/keyboardShortcuts';

describe('KeyboardShortcutRegistry', () => {
  it('triggers matching shortcuts and suppresses bare keys inside inputs', () => {
    const registry = new KeyboardShortcutRegistry();
    const openSearch = vi.fn();
    const quickBook = vi.fn();

    registry.register({
      id: 'search',
      key: 'k',
      ctrl: true,
      description: 'Open unified salon search',
      handler: openSearch,
    });
    registry.register({
      id: 'quick-book',
      key: 'b',
      description: 'Start booking flow',
      handler: quickBook,
    });

    const input = document.createElement('input');
    document.body.appendChild(input);

    const bareInInput = new KeyboardEvent('keydown', { key: 'b', bubbles: true, cancelable: true });
    Object.defineProperty(bareInInput, 'target', { value: input });
    expect(registry.handleEvent(bareInInput)).toBe(false);
    expect(quickBook).not.toHaveBeenCalled();

    const ctrlInInput = new KeyboardEvent('keydown', { key: 'k', ctrlKey: true, cancelable: true });
    Object.defineProperty(ctrlInInput, 'target', { value: input });
    expect(registry.handleEvent(ctrlInInput)).toBe(true);
    expect(openSearch).toHaveBeenCalledTimes(1);

    input.remove();
  });
});
