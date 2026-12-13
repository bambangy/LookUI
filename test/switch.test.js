// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Bambang Yudhotomo — LookUI
import { describe, it, expect, vi, afterEach } from 'vitest';
import { lkSwitch } from '../src/js/components/form.js';

describe('lkSwitch', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('enhances a checkbox input as a switch with role="switch"', () => {
    document.body.innerHTML = '<input type="checkbox" id="sw" />';
    const node = document.getElementById('sw');
    const sw = lkSwitch('#sw', { label: 'Notify' });
    expect(node.classList.contains('lk-switch')).toBe(true);
    expect(node.getAttribute('role')).toBe('switch');
    expect(node.getAttribute('aria-checked')).toBe('false');
    sw.destroy();
  });

  it('fires onChange with the checked state when toggled by the user', () => {
    document.body.innerHTML = '<input type="checkbox" id="sw" />';
    const onChange = vi.fn();
    const sw = lkSwitch('#sw', { onChange });
    const node = document.getElementById('sw');
    node.checked = true;
    node.dispatchEvent(new Event('change'));
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange.mock.calls[0][0]).toBe(true);
    expect(node.getAttribute('aria-checked')).toBe('true');
    sw.destroy();
  });

  it('comp.toggle() flips the checked state and aria-checked', () => {
    document.body.innerHTML = '<input type="checkbox" id="sw" />';
    const sw = lkSwitch('#sw');
    sw.toggle();
    expect(sw.checked).toBe(true);
    expect(document.getElementById('sw').getAttribute('aria-checked')).toBe('true');
    sw.destroy();
  });

  it('beforeChange can veto the toggle and the switch reverts', () => {
    document.body.innerHTML = '<input type="checkbox" id="sw" />';
    const beforeChange = vi.fn(() => false);
    const sw = lkSwitch('#sw', { beforeChange });
    const node = document.getElementById('sw');
    node.checked = true;
    node.dispatchEvent(new Event('change'));
    expect(beforeChange).toHaveBeenCalled();
    expect(node.checked).toBe(false);
    sw.destroy();
  });

  it('destroy() removes the lk-switch class, role and aria-checked without throwing', () => {
    document.body.innerHTML = '<input type="checkbox" id="sw" />';
    const node = document.getElementById('sw');
    const sw = lkSwitch('#sw', { label: 'Notify' });
    expect(() => sw.destroy()).not.toThrow();
    expect(node.classList.contains('lk-switch')).toBe(false);
    expect(node.hasAttribute('role')).toBe(false);
    expect(node.hasAttribute('aria-checked')).toBe(false);
  });
});
