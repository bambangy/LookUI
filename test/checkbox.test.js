// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Bambang Yudhotomo — LookUI
import { describe, it, expect, vi, afterEach } from 'vitest';
import { lkCheckbox } from '../src/js/components/form.js';

describe('lkCheckbox', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('enhances a checkbox input with the lk-checkbox class', () => {
    document.body.innerHTML = '<input type="checkbox" id="chk" />';
    const node = document.getElementById('chk');
    const chk = lkCheckbox('#chk', { label: 'Agree' });
    expect(node.classList.contains('lk-checkbox')).toBe(true);
    expect(chk.checked).toBe(false);
    chk.destroy();
  });

  it('fires onChange with the checked state when toggled by the user', () => {
    document.body.innerHTML = '<input type="checkbox" id="chk" />';
    const onChange = vi.fn();
    const chk = lkCheckbox('#chk', { onChange });
    const node = document.getElementById('chk');
    node.checked = true;
    node.dispatchEvent(new Event('change'));
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange.mock.calls[0][0]).toBe(true);
    expect(onChange.mock.calls[0][1].source).toBe('change');
    chk.destroy();
  });

  it('beforeChange can veto the toggle and the checkbox reverts', () => {
    document.body.innerHTML = '<input type="checkbox" id="chk" />';
    const beforeChange = vi.fn(() => false);
    const chk = lkCheckbox('#chk', { beforeChange });
    const node = document.getElementById('chk');
    node.checked = true;
    node.dispatchEvent(new Event('change'));
    expect(beforeChange).toHaveBeenCalled();
    expect(node.checked).toBe(false);
    expect(chk.checked).toBe(false);
    chk.destroy();
  });

  it('comp.toggle() flips the checked state', () => {
    document.body.innerHTML = '<input type="checkbox" id="chk" />';
    const chk = lkCheckbox('#chk');
    chk.toggle();
    expect(chk.checked).toBe(true);
    chk.destroy();
  });

  it('destroy() removes the lk-checkbox class without throwing', () => {
    document.body.innerHTML = '<input type="checkbox" id="chk" />';
    const node = document.getElementById('chk');
    const chk = lkCheckbox('#chk', { label: 'Agree' });
    expect(() => chk.destroy()).not.toThrow();
    expect(node.classList.contains('lk-checkbox')).toBe(false);
  });
});
