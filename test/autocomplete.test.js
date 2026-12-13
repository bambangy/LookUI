// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Bambang Yudhotomo — LookUI
import { describe, it, expect, vi, afterEach } from 'vitest';
import { lkAutocomplete } from '../src/js/components/autocomplete.js';

describe('lkAutocomplete', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('types to filter a local array source, picks a suggestion, and destroys without error', () => {
    const input = document.createElement('input');
    document.body.appendChild(input);

    const onChange = vi.fn();
    const comp = lkAutocomplete(input, {
      source: ['Amsterdam', 'Berlin', 'Bogotá'],
      delay: 0,
      onChange,
    });

    input.focus();
    input.value = 'am';
    input.dispatchEvent(new Event('input', { bubbles: true }));

    expect(onChange).toHaveBeenCalledWith('am', expect.objectContaining({ source: 'input' }));
    expect(comp.items.length).toBe(1);
    expect(comp.items[0]).toBe('Amsterdam');

    const option = comp.listEl.querySelector('.lk-autocomplete__option');
    expect(option).toBeTruthy();
    option.dispatchEvent(new MouseEvent('click', { bubbles: true }));

    expect(comp.value).toBe('Amsterdam');
    expect(onChange).toHaveBeenCalledWith('Amsterdam', expect.objectContaining({ source: 'select' }));

    expect(() => comp.destroy()).not.toThrow();
  });

  it('setValue() mirrors a pick with source "api" and clear() empties the value', () => {
    const input = document.createElement('input');
    document.body.appendChild(input);
    const onChange = vi.fn();
    const comp = lkAutocomplete(input, { source: ['One', 'Two'], delay: 0, onChange });

    comp.setValue('Two');
    expect(comp.value).toBe('Two');
    expect(onChange).toHaveBeenCalledWith('Two', expect.objectContaining({ source: 'api' }));

    comp.clear();
    expect(comp.value).toBe('');
    expect(onChange).toHaveBeenCalledWith('', expect.objectContaining({ source: 'clear' }));

    expect(() => comp.destroy()).not.toThrow();
  });
});
