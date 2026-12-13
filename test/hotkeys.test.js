// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Bambang Yudhotomo — LookUI
import { describe, it, expect, vi, afterEach } from 'vitest';
import { lkHotkeys } from '../src/js/composables/hotkeys.js';

describe('lkHotkeys', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('constructs with a scoped element, fires a matching shortcut, and destroys without error', () => {
    const scope = document.createElement('div');
    scope.tabIndex = -1;
    document.body.appendChild(scope);

    const handler = vi.fn();
    const hk = lkHotkeys({}, { scope });
    hk.add('ctrl+k', handler);

    const ev = new KeyboardEvent('keydown', {
      key: 'k', code: 'KeyK', ctrlKey: true, bubbles: true, cancelable: true,
    });
    scope.dispatchEvent(ev);

    expect(handler).toHaveBeenCalledTimes(1);
    expect(handler.mock.calls[0][1].keys).toBe('ctrl+k');

    expect(() => hk.destroy()).not.toThrow();
  });

  it('does not fire after disable(), and remove() drops a binding', () => {
    const scope = document.createElement('div');
    document.body.appendChild(scope);

    const handler = vi.fn();
    const hk = lkHotkeys({ 'ctrl+j': handler }, { scope });

    hk.disable();
    scope.dispatchEvent(new KeyboardEvent('keydown', {
      key: 'j', code: 'KeyJ', ctrlKey: true, bubbles: true, cancelable: true,
    }));
    expect(handler).not.toHaveBeenCalled();

    hk.enable();
    hk.remove('ctrl+j');
    scope.dispatchEvent(new KeyboardEvent('keydown', {
      key: 'j', code: 'KeyJ', ctrlKey: true, bubbles: true, cancelable: true,
    }));
    expect(handler).not.toHaveBeenCalled();

    hk.destroy();
  });
});
