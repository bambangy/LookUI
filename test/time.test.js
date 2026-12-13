// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Bambang Yudhotomo — LookUI
import { describe, it, expect, vi, afterEach } from 'vitest';
import { lkTime } from '../src/js/components/time.js';

function makeInput() {
  const input = document.createElement('input');
  document.body.appendChild(input);
  return input;
}

describe('lkTime', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('enhances an <input> into a time field with a clock button', () => {
    const input = makeInput();
    const time = lkTime(input, { value: '09:30' });
    expect(time.value).toBe('09:30');
    expect(time.inputEl.classList.contains('lk-time__input')).toBe(true);
    time.destroy();
  });

  it('typed entry is parsed leniently on change and fires onChange', () => {
    const onChange = vi.fn();
    const input = makeInput();
    const time = lkTime(input, { value: null, onChange });

    time.inputEl.value = '930pm';
    time.inputEl.dispatchEvent(new Event('change', { bubbles: true }));

    expect(time.value).toBe('21:30');
    expect(onChange).toHaveBeenCalledWith('21:30', expect.objectContaining({ source: 'input', component: time }));

    time.destroy();
  });

  it('open()/close() toggle the popup and confirm() commits the draft via onConfirm', () => {
    const onConfirm = vi.fn();
    const input = makeInput();
    const time = lkTime(input, { value: '08:00', onConfirm });

    time.open();
    expect(time.isOpen).toBe(true);

    const hourSel = time.panelEl.querySelector('[data-part="hour"]');
    hourSel.value = '10';
    hourSel.dispatchEvent(new Event('change', { bubbles: true }));

    const okBtn = time.panelEl.querySelector('.lk-time-panel__actions .lk-btn--primary');
    okBtn.click();

    expect(time.isOpen).toBe(false);
    expect(time.value).toBe('10:00');
    expect(onConfirm).toHaveBeenCalledWith('10:00', expect.objectContaining({ component: time }));

    time.destroy();
  });

  it('programmatic value assignment is silent', () => {
    const onChange = vi.fn();
    const input = makeInput();
    const time = lkTime(input, { value: '08:00', onChange });
    time.value = '12:00';
    expect(time.value).toBe('12:00');
    expect(onChange).not.toHaveBeenCalled();
    time.destroy();
  });

  it('enabled/hidden toggle via applyBase', () => {
    const input = makeInput();
    const time = lkTime(input);
    expect(time.enabled).toBe(true);
    time.enabled = false;
    expect(time.inputEl.disabled).toBe(true);
    time.enabled = true;
    time.destroy();
  });

  it('destroy() closes the popup and restores the original input', () => {
    const input = makeInput();
    const time = lkTime(input, { value: '08:00' });
    time.open();
    expect(() => time.destroy()).not.toThrow();
    expect(input.classList.contains('lk-time__input')).toBe(false);
    expect(input.isConnected).toBe(true);
  });
});
