// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Bambang Yudhotomo — LookUI
import { describe, it, expect, vi, afterEach } from 'vitest';
import { lkRadio } from '../src/js/components/form.js';

describe('lkRadio', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('enhances a radio input with the lk-radio class', () => {
    document.body.innerHTML = '<input type="radio" id="r1" name="grp" value="a" />';
    const node = document.getElementById('r1');
    const radio = lkRadio('#r1', { label: 'Option A' });
    expect(node.classList.contains('lk-radio')).toBe(true);
    expect(radio.checked).toBe(false);
    radio.destroy();
  });

  it('fires onChange with the radio value when selected by the user', () => {
    document.body.innerHTML = `
      <input type="radio" id="r1" name="grp" value="a" />
      <input type="radio" id="r2" name="grp" value="b" />
    `;
    const onChange = vi.fn();
    const radio = lkRadio('#r1', { onChange });
    const node = document.getElementById('r1');
    node.checked = true;
    node.dispatchEvent(new Event('change'));
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange.mock.calls[0][0]).toBe('a');
    expect(onChange.mock.calls[0][1].source).toBe('change');
    radio.destroy();
  });

  it('beforeChange can veto the selection and the radio reverts', () => {
    document.body.innerHTML = `
      <input type="radio" id="r1" name="grp" value="a" />
      <input type="radio" id="r2" name="grp" value="b" />
    `;
    const beforeChange = vi.fn(() => false);
    const radio = lkRadio('#r1', { beforeChange });
    const node = document.getElementById('r1');
    node.checked = true;
    node.dispatchEvent(new Event('change'));
    expect(beforeChange).toHaveBeenCalled();
    expect(node.checked).toBe(false);
    radio.destroy();
  });

  it('destroy() removes the lk-radio class without throwing', () => {
    document.body.innerHTML = '<input type="radio" id="r1" name="grp" value="a" />';
    const node = document.getElementById('r1');
    const radio = lkRadio('#r1', { label: 'Option A' });
    expect(() => radio.destroy()).not.toThrow();
    expect(node.classList.contains('lk-radio')).toBe(false);
  });
});
