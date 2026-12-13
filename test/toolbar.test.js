// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Bambang Yudhotomo — LookUI
import { describe, it, expect, vi, afterEach } from 'vitest';
import { lkToolbar } from '../src/js/composables/toolbar.js';

describe('lkToolbar', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('constructs with items, get(id) returns a live component, clicking fires onAction, and destroys without error', () => {
    const onAction = vi.fn();
    const onClick = vi.fn();
    const mount = document.createElement('div');
    document.body.appendChild(mount);

    const tb = lkToolbar({
      mount,
      items: [
        { id: 'save', type: 'button', text: 'Save', onClick },
        { type: 'separator' },
        { type: 'spacer' },
      ],
      onAction,
    });

    const saveBtn = tb.get('save');
    expect(saveBtn).toBeTruthy();
    expect(saveBtn.el.tagName).toBe('BUTTON');

    saveBtn.el.click();

    expect(onClick).toHaveBeenCalledTimes(1);
    expect(onAction).toHaveBeenCalledTimes(1);
    expect(onAction.mock.calls[0][0].id).toBe('save');
    expect(onAction.mock.calls[0][1].type).toBe('click');

    expect(() => tb.destroy()).not.toThrow();
  });
});
