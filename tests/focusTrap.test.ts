import { describe, expect, it, vi } from 'vitest';
import { createFocusTrap, getFocusableElements } from '../src/a11y/focusTrap';

describe('focusTrap', () => {
  it('wraps Tab and Shift+Tab inside container and restores focus on cleanup', () => {
    const trigger = document.createElement('button');
    trigger.textContent = 'Open modal';
    document.body.appendChild(trigger);
    trigger.focus();

    const dialog = document.createElement('div');
    const first = document.createElement('button');
    first.textContent = 'First';
    const disabled = document.createElement('button');
    disabled.disabled = true;
    const last = document.createElement('input');
    dialog.append(first, disabled, last);
    document.body.appendChild(dialog);

    const onEscape = vi.fn();
    const release = createFocusTrap(dialog, onEscape);

    expect(getFocusableElements(dialog)).toEqual([first, last]);
    expect(document.activeElement).toBe(first);

    const shiftTab = new KeyboardEvent('keydown', { key: 'Tab', shiftKey: true, cancelable: true });
    dialog.dispatchEvent(shiftTab);
    expect(shiftTab.defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(last);

    const tab = new KeyboardEvent('keydown', { key: 'Tab', cancelable: true });
    dialog.dispatchEvent(tab);
    expect(tab.defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(first);

    dialog.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(onEscape).toHaveBeenCalledTimes(1);

    release();
    expect(document.activeElement).toBe(trigger);

    trigger.remove();
    dialog.remove();
  });
});
