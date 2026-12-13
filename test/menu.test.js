// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Bambang Yudhotomo — LookUI
import { describe, it, expect, vi, afterEach } from 'vitest';
import { lkMenu } from '../src/js/composables/menu.js';

describe('lkMenu', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('constructs with a target + items (item/separator/header) and destroys without error', () => {
    const trigger = document.createElement('button');
    document.body.appendChild(trigger);
    const menu = lkMenu(trigger, {
      items: [
        { type: 'header', text: 'Section' },
        { id: 'rename', text: 'Rename' },
        { type: 'separator' },
        { id: 'share', text: 'Share' },
      ],
    });
    expect(menu.isOpen).toBe(false);
    expect(() => menu.destroy()).not.toThrow();
  });

  it('open() opens the menu, clicking an item fires onAction, then close()/destroy() work', () => {
    const trigger = document.createElement('button');
    document.body.appendChild(trigger);
    const onAction = vi.fn();
    const menu = lkMenu(trigger, {
      items: [
        { id: 'rename', text: 'Rename' },
        { id: 'share', text: 'Share' },
      ],
      onAction,
    });

    menu.open();
    expect(menu.isOpen).toBe(true);

    const itemEl = menu.el.querySelector('[data-id="rename"]');
    expect(itemEl).toBeTruthy();
    itemEl.click();

    expect(onAction).toHaveBeenCalledTimes(1);
    const [item, ctx] = onAction.mock.calls[0];
    expect(item.id).toBe('rename');
    expect(['key', 'click']).toContain(ctx.source);

    // closeOnAction defaults to true
    expect(menu.isOpen).toBe(false);

    menu.open();
    expect(menu.isOpen).toBe(true);
    menu.close();
    expect(menu.isOpen).toBe(false);

    expect(() => menu.destroy()).not.toThrow();
  });

  it('works as a manual menu with no target element', () => {
    const onAction = vi.fn();
    const menu = lkMenu({ items: [{ id: 'a', text: 'A' }], onAction });
    menu.open(10, 10);
    expect(menu.isOpen).toBe(true);
    menu.activate('a');
    expect(onAction).toHaveBeenCalledTimes(1);
    expect(() => menu.destroy()).not.toThrow();
  });
});
