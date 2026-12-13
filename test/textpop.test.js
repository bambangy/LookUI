// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Bambang Yudhotomo — LookUI
import { describe, it, expect, vi, afterEach } from 'vitest';
import { lkTextPop } from '../src/js/components/textPop.js';

const DATA = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' },
  { id: 3, name: 'Carol' },
];

function makeInput() {
  const input = document.createElement('input');
  document.body.appendChild(input);
  return input;
}

describe('lkTextPop', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('constructs against an <input>, builds a trigger and starts with no value', () => {
    const input = makeInput();
    const comp = lkTextPop(input, { dataSource: DATA });
    expect(comp.value).toBeNull();
    expect(comp.multiple).toBe(false);
    expect(comp.mode).toBe('modal');
    expect(input.type).toBe('hidden');
    comp.destroy();
  });

  it('open() shows the overlay and picking a row commits the value via onChange', () => {
    const onChange = vi.fn();
    const input = makeInput();
    const comp = lkTextPop(input, { dataSource: DATA, onChange });

    comp.open();
    expect(comp.isOpen).toBe(true);

    const row = comp.grid.el.querySelector('.lk-datagrid__row');
    expect(row).not.toBeNull();
    row.dispatchEvent(new MouseEvent('click', { bubbles: true }));

    expect(comp.value).toBe(1);
    expect(onChange).toHaveBeenCalledWith(1, expect.objectContaining({ source: 'select', item: DATA[0] }));
    expect(comp.isOpen).toBe(false); // picking closes a single-select popup
    comp.destroy();
  });

  it('multiple mode accumulates values and clear() resets them', () => {
    const input = makeInput();
    const comp = lkTextPop(input, { dataSource: DATA, multiple: true, value: [1, 2] });
    expect(comp.value).toEqual([1, 2]);
    expect(comp.selectedRows.map((r) => r.name)).toEqual(['Alice', 'Bob']);

    comp.clear();
    expect(comp.value).toEqual([]);
    comp.destroy();
  });

  it('programmatic value = sets the selection silently and syncs the hidden input', () => {
    const input = makeInput();
    const comp = lkTextPop(input, { dataSource: DATA });
    comp.value = 2;
    expect(comp.value).toBe(2);
    expect(input.value).toBe('2');
    comp.destroy();
  });

  it('enabled / disabled toggles the trigger state', () => {
    const input = makeInput();
    const comp = lkTextPop(input, { dataSource: DATA });
    expect(comp.enabled).toBe(true);
    comp.enabled = false;
    expect(comp.disabled).toBe(true);
    expect(input.disabled).toBe(true);
    comp.enabled = true;
    expect(comp.disabled).toBe(false);
    comp.destroy();
  });

  it('destroy() restores the original <input> and removes the generated trigger', () => {
    const input = makeInput();
    input.id = 'pick-one';
    const comp = lkTextPop(input, { dataSource: DATA });
    expect(document.querySelector('.lk-textpop')).not.toBeNull();

    comp.destroy();
    expect(document.querySelector('.lk-textpop')).toBeNull();
    expect(document.getElementById('pick-one')).toBe(input);
    expect(input.type).not.toBe('hidden');
  });
});
