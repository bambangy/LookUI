// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Bambang Yudhotomo — LookUI
import { describe, it, expect, vi, afterEach } from 'vitest';
import { lkPhone } from '../src/js/components/phone.js';

function makeInput() {
  const input = document.createElement('input');
  document.body.appendChild(input);
  return input;
}

describe('lkPhone', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('enhances an <input> into a country dropdown + digits field', () => {
    const input = makeInput();
    const phone = lkPhone(input, { country: 'ID' });
    expect(phone.country).toBe('ID');
    expect(phone.dialCode).toBe('+62');
    expect(phone.inputEl.classList.contains('lk-phone__input')).toBe(true);
    phone.destroy();
  });

  it('typing digits commits an E.164 value and fires onChange', () => {
    const onChange = vi.fn();
    const input = makeInput();
    const phone = lkPhone(input, { country: 'ID', onChange });

    phone.inputEl.value = '81234567';
    phone.inputEl.dispatchEvent(new Event('input', { bubbles: true }));

    expect(phone.value).toBe('+6281234567');
    expect(onChange).toHaveBeenCalledWith('+6281234567', expect.objectContaining({ source: 'input', component: phone }));

    phone.destroy();
  });

  it('programmatic value assignment via setValue is silent and parses an international number', () => {
    const onChange = vi.fn();
    const input = makeInput();
    const phone = lkPhone(input, { country: 'ID', onChange });

    phone.value = '+15551234567';
    expect(phone.country).toBe('US');
    expect(phone.value).toBe('+15551234567');
    expect(onChange).not.toHaveBeenCalled();

    phone.destroy();
  });

  it('enabled/hidden toggle via applyBase', () => {
    const input = makeInput();
    const phone = lkPhone(input);
    expect(phone.enabled).toBe(true);
    phone.enabled = false;
    expect(phone.inputEl.disabled).toBe(true);
    phone.enabled = true;
    phone.destroy();
  });

  it('destroy() restores the original input and removes added DOM', () => {
    const input = makeInput();
    const phone = lkPhone(input, { name: 'phoneNumber' });
    expect(() => phone.destroy()).not.toThrow();
    expect(input.classList.contains('lk-phone__input')).toBe(false);
    expect(document.querySelector('.lk-phone')).toBeNull();
    expect(input.isConnected).toBe(true);
  });
});
