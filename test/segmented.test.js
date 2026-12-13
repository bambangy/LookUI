// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Bambang Yudhotomo — LookUI
import { describe, it, expect, vi, afterEach } from 'vitest';
import { lkSegmented } from '../src/js/components/segmented.js';

describe('lkSegmented', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('constructs from items, selects on click, and destroys without error', () => {
    const container = document.createElement('div');
    document.body.appendChild(container);

    const onChange = vi.fn();
    const comp = lkSegmented(container, {
      items: [
        { value: 'day', label: 'Day' },
        { value: 'week', label: 'Week' },
      ],
      value: 'day',
      onChange,
    });

    expect(comp.value).toBe('day');
    expect(container.classList.contains('lk-segmented')).toBe(true);

    const buttons = container.querySelectorAll('.lk-segmented__item');
    expect(buttons.length).toBe(2);

    buttons[1].dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, detail: 1 }));
    expect(comp.value).toBe('week');
    expect(onChange).toHaveBeenCalledWith('week', expect.objectContaining({ source: 'click' }));

    expect(() => comp.destroy()).not.toThrow();
  });

  it('enabled toggles via applyBase-style disabled property', () => {
    const container = document.createElement('div');
    document.body.appendChild(container);
    const comp = lkSegmented(container, {
      items: [{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }],
      value: 'a',
    });

    expect(comp.enabled).toBe(true);
    comp.enabled = false;
    expect(comp.enabled).toBe(false);
    expect(comp.disabled).toBe(true);

    expect(() => comp.destroy()).not.toThrow();
  });
});
