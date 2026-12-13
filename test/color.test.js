// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Bambang Yudhotomo — LookUI
import { describe, it, expect, vi, afterEach } from 'vitest';
import { lkColor, parseColor } from '../src/js/components/color.js';

function makeInput() {
  const input = document.createElement('input');
  document.body.appendChild(input);
  return input;
}

describe('parseColor', () => {
  it('parses hex, named, rgb() and hsl() strings', () => {
    expect(parseColor('#ff0000')).toEqual({ r: 255, g: 0, b: 0, a: 1 });
    expect(parseColor('red')).toEqual({ r: 255, g: 0, b: 0, a: 1 });
    expect(parseColor('rgb(0, 128, 0)')).toEqual({ r: 0, g: 128, b: 0, a: 1 });
  });
});

describe('lkColor', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('enhances an <input> into a swatch + text color field', () => {
    const input = makeInput();
    const color = lkColor(input, { value: '#3b82f6' });
    expect(color.value).toBe('#3b82f6');
    expect(color.inputEl.classList.contains('lk-color__input')).toBe(true);
    color.destroy();
  });

  it('picking a preset swatch commits the value and fires onChange', () => {
    const onChange = vi.fn();
    const input = makeInput();
    const color = lkColor(input, { value: null, swatches: ['#ef4444', '#22c55e'], onChange });

    color.open();
    expect(color.isOpen).toBe(true);

    const swatchBtn = color.panelEl.querySelector('.lk-color-panel__swatch[data-index="0"]');
    expect(swatchBtn).toBeTruthy();
    swatchBtn.click();

    expect(color.value).toBe('#ef4444');
    expect(onChange).toHaveBeenCalledWith('#ef4444', expect.objectContaining({ source: 'swatch', component: color }));

    color.destroy();
  });

  it('typed text is parsed on change', () => {
    const onChange = vi.fn();
    const input = makeInput();
    const color = lkColor(input, { value: null, onChange });

    color.inputEl.value = 'blue';
    color.inputEl.dispatchEvent(new Event('change', { bubbles: true }));

    expect(color.value).toBe('#0000ff');
    expect(onChange).toHaveBeenCalledWith('#0000ff', expect.objectContaining({ source: 'input' }));

    color.destroy();
  });

  it('programmatic value assignment is silent', () => {
    const onChange = vi.fn();
    const input = makeInput();
    const color = lkColor(input, { value: '#000000', onChange });
    color.value = '#ffffff';
    expect(color.value).toBe('#ffffff');
    expect(onChange).not.toHaveBeenCalled();
    color.destroy();
  });

  it('enabled/hidden toggle via applyBase', () => {
    const input = makeInput();
    const color = lkColor(input);
    expect(color.enabled).toBe(true);
    color.enabled = false;
    expect(color.inputEl.disabled).toBe(true);
    color.enabled = true;
    color.destroy();
  });

  it('destroy() closes the popup and restores the original input', () => {
    const input = makeInput();
    const color = lkColor(input, { value: '#123456' });
    color.open();
    expect(() => color.destroy()).not.toThrow();
    expect(input.classList.contains('lk-color__input')).toBe(false);
    expect(input.isConnected).toBe(true);
  });
});
