// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Bambang Yudhotomo — LookUI
import { describe, it, expect, vi, afterEach } from 'vitest';
import { lkNumber } from '../src/js/components/number.js';

function makeInput() {
  const input = document.createElement('input');
  document.body.appendChild(input);
  return input;
}

describe('lkNumber', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('enhances an <input> and formats the initial value', () => {
    const input = makeInput();
    const num = lkNumber(input, { value: 5, min: 0, max: 10 });
    expect(num.value).toBe(5);
    expect(num.inputEl.classList.contains('lk-number__input')).toBe(true);
    num.destroy();
  });

  it('typing then blurring commits the parsed value and fires onChange', () => {
    const onChange = vi.fn();
    const input = makeInput();
    const num = lkNumber(input, { value: 0, onChange });

    num.inputEl.dispatchEvent(new Event('focus'));
    num.inputEl.value = '42';
    num.inputEl.dispatchEvent(new Event('input', { bubbles: true }));
    num.inputEl.dispatchEvent(new Event('blur'));

    expect(num.value).toBe(42);
    expect(onChange).toHaveBeenCalledWith(42, expect.objectContaining({ source: 'input', component: num }));

    num.destroy();
  });

  it('spinners step the value and clamp to min/max', () => {
    const onChange = vi.fn();
    const input = makeInput();
    const num = lkNumber(input, { value: 9, min: 0, max: 10, spinners: true, onChange });

    num.stepUp(1);
    expect(num.value).toBe(10);
    expect(onChange).toHaveBeenCalledWith(10, expect.objectContaining({ source: 'api' }));

    num.stepUp(1);
    expect(num.value).toBe(10); // clamped, no further change event re-fired with same value

    num.destroy();
  });

  it('programmatic value assignment is silent', () => {
    const onChange = vi.fn();
    const input = makeInput();
    const num = lkNumber(input, { value: 1, onChange });
    num.value = 7;
    expect(num.value).toBe(7);
    expect(onChange).not.toHaveBeenCalled();
    num.destroy();
  });

  it('enabled/hidden toggle via applyBase', () => {
    const input = makeInput();
    const num = lkNumber(input);
    expect(num.enabled).toBe(true);
    num.enabled = false;
    expect(num.inputEl.disabled).toBe(true);
    num.enabled = true;
    num.destroy();
  });

  it('destroy() restores the original input attributes without throwing', () => {
    const input = makeInput();
    const num = lkNumber(input, { value: 3 });
    expect(() => num.destroy()).not.toThrow();
    expect(input.classList.contains('lk-number__input')).toBe(false);
    expect(input.isConnected).toBe(true);
  });
});
