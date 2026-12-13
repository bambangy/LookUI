// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Bambang Yudhotomo — LookUI
import { describe, it, expect, vi, afterEach } from 'vitest';
import { lkTextbox } from '../src/js/components/form.js';

describe('lkTextbox', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('wraps an input with the lk-input class and field props', () => {
    document.body.innerHTML = '<input id="field" />';
    const node = document.getElementById('field');
    const tb = lkTextbox('#field', { label: 'Name' });
    expect(node.classList.contains('lk-input')).toBe(true);
    expect(tb.el).toBe(node);
    expect(tb.label).toBe('Name');
    tb.destroy();
  });

  it('fires onChange with the committed value on native change', () => {
    document.body.innerHTML = '<input id="field" />';
    const onChange = vi.fn();
    const tb = lkTextbox('#field', { onChange });
    const node = document.getElementById('field');
    node.value = 'hello';
    node.dispatchEvent(new Event('change'));
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange.mock.calls[0][0]).toBe('hello');
    expect(onChange.mock.calls[0][1].source).toBe('change');
    expect(onChange.mock.calls[0][1].component).toBe(tb);
    tb.destroy();
  });

  it('fires onInput on every keystroke', () => {
    document.body.innerHTML = '<input id="field" />';
    const onInput = vi.fn();
    const tb = lkTextbox('#field', { onInput });
    const node = document.getElementById('field');
    node.value = 'a';
    node.dispatchEvent(new Event('input'));
    expect(onInput).toHaveBeenCalledTimes(1);
    expect(onInput.mock.calls[0][1].source).toBe('input');
    tb.destroy();
  });

  it('value setter is silent (programmatic) and getter reflects node.value', () => {
    document.body.innerHTML = '<input id="field" />';
    const tb = lkTextbox('#field');
    tb.value = 'set-programmatically';
    expect(tb.value).toBe('set-programmatically');
    tb.destroy();
  });

  it('destroy() unwraps the node and removes the lk-input classes', () => {
    document.body.innerHTML = '<input id="field" />';
    const node = document.getElementById('field');
    const tb = lkTextbox('#field', { label: 'Name' });
    expect(() => tb.destroy()).not.toThrow();
    expect(node.classList.contains('lk-input')).toBe(false);
    expect(node.closest('.lk-field')).toBeNull();
  });
});
