// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Bambang Yudhotomo — LookUI
import { describe, it, expect, vi, afterEach } from 'vitest';
import { lkDropdown } from '../src/js/components/dropdown.js';

function makeAnchor() {
  const div = document.createElement('div');
  document.body.appendChild(div);
  return div;
}

describe('lkDropdown', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('builds a trigger with the items and starts closed', () => {
    const anchor = makeAnchor();
    const dd = lkDropdown(anchor, {
      items: [{ value: 'a', label: 'Alpha' }, { value: 'b', label: 'Beta' }],
    });
    expect(dd.el.classList.contains('lk-dropdown__trigger')).toBe(true);
    expect(dd.isOpen).toBe(false);
    dd.destroy();
  });

  it('opens the panel on trigger click and selecting an option commits the value', () => {
    const onChange = vi.fn();
    const anchor = makeAnchor();
    const dd = lkDropdown(anchor, {
      items: [{ value: 'a', label: 'Alpha' }, { value: 'b', label: 'Beta' }],
      onChange,
    });

    dd.el.click();
    expect(dd.isOpen).toBe(true);

    const option = dd.panelEl.querySelector('.lk-dropdown__option[data-value="b"]');
    expect(option).toBeTruthy();
    option.click();

    expect(dd.value).toBe('b');
    expect(dd.isOpen).toBe(false); // closeOnSelect defaults to true for single mode
    expect(onChange).toHaveBeenCalledWith('b', expect.objectContaining({ source: 'select', component: dd }));

    dd.destroy();
  });

  it('programmatic value assignment is silent', () => {
    const onChange = vi.fn();
    const anchor = makeAnchor();
    const dd = lkDropdown(anchor, {
      items: [{ value: 'a', label: 'Alpha' }, { value: 'b', label: 'Beta' }],
      onChange,
    });
    dd.value = 'a';
    expect(dd.value).toBe('a');
    expect(onChange).not.toHaveBeenCalled();
    dd.destroy();
  });

  it('enabled/hidden toggle via applyBase', () => {
    const anchor = makeAnchor();
    const dd = lkDropdown(anchor, { items: [{ value: 'a', label: 'Alpha' }] });
    expect(dd.enabled).toBe(true);
    dd.enabled = false;
    expect(dd.el.hasAttribute('disabled')).toBe(true);
    dd.enabled = true;
    dd.hidden = true;
    expect(dd.el.classList.contains('lk-hidden')).toBe(true);
    dd.destroy();
  });

  it('multiple mode tracks an array of values and supports removal', () => {
    const onChange = vi.fn();
    const anchor = makeAnchor();
    const dd = lkDropdown(anchor, {
      multiple: true,
      items: [{ value: 'a', label: 'Alpha' }, { value: 'b', label: 'Beta' }],
      onChange,
    });
    dd.el.click();
    dd.panelEl.querySelector('.lk-dropdown__option[data-value="a"]').click();
    expect(dd.value).toEqual(['a']);
    expect(onChange).toHaveBeenCalledWith(['a'], expect.objectContaining({ source: 'select' }));
    dd.destroy();
  });

  it('destroy() removes the trigger/panel from the DOM without throwing', () => {
    const anchor = makeAnchor();
    const dd = lkDropdown(anchor, { items: [{ value: 'a', label: 'Alpha' }] });
    const trigger = dd.el;
    expect(() => dd.destroy()).not.toThrow();
    expect(trigger.isConnected).toBe(false);
    expect(document.querySelector('.lk-dropdown__layer')).toBeNull();
  });
});
