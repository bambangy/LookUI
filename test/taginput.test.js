// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Bambang Yudhotomo — LookUI
import { describe, it, expect, vi, afterEach } from 'vitest';
import { lkTagInput } from '../src/js/components/tagInput.js';

describe('lkTagInput', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('adds a tag by typing Enter and removes it, firing onChange with the right source', () => {
    const input = document.createElement('input');
    document.body.appendChild(input);

    const onChange = vi.fn();
    const comp = lkTagInput(input, { onChange });

    expect(comp.value).toEqual([]);

    input.value = 'alpha';
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }));

    expect(comp.value).toEqual(['alpha']);
    expect(onChange).toHaveBeenCalledWith(['alpha'], expect.objectContaining({ source: 'add', added: ['alpha'] }));

    comp.remove('alpha');
    expect(comp.value).toEqual([]);
    expect(onChange).toHaveBeenCalledWith([], expect.objectContaining({ source: 'api', removed: ['alpha'] }));

    expect(() => comp.destroy()).not.toThrow();
  });

  it('comp.add() rejects duplicates via onReject and enabled toggles disabled state', () => {
    const input = document.createElement('input');
    document.body.appendChild(input);

    const onReject = vi.fn();
    const comp = lkTagInput(input, { value: ['beta'], onReject });

    expect(comp.value).toEqual(['beta']);

    comp.add(['beta']);
    expect(comp.value).toEqual(['beta']);
    expect(onReject).toHaveBeenCalledWith(
      [expect.objectContaining({ tag: 'beta', reason: 'duplicate' })],
      expect.objectContaining({ component: comp }),
    );

    expect(comp.enabled).toBe(true);
    comp.enabled = false;
    expect(comp.enabled).toBe(false);

    expect(() => comp.destroy()).not.toThrow();
  });
});
