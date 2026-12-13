// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Bambang Yudhotomo — LookUI
import { describe, it, expect, vi, afterEach } from 'vitest';
import { lkPointer } from '../src/js/composables/pointer.js';

describe('lkPointer', () => {
  afterEach(() => {
    document.documentElement.removeAttribute('data-lk-pointer');
    document.documentElement.classList.remove('lk-touch', 'lk-no-touch');
  });

  it('defaults to "fine" when matchMedia is unavailable (jsdom) and applies the attribute/classes to <html>', () => {
    const pointer = lkPointer();
    expect(pointer.kind).toBe('fine');
    expect(pointer.coarse).toBe(false);
    expect(pointer.touch).toBe(false);
    expect(pointer.mode).toBe('auto');
    expect(pointer.el).toBe(document.documentElement);
    expect(document.documentElement.getAttribute('data-lk-pointer')).toBe('fine');
    expect(document.documentElement.classList.contains('lk-no-touch')).toBe(true);
    expect(document.documentElement.classList.contains('lk-touch')).toBe(false);
    pointer.destroy();
  });

  it('set("coarse") forces touch sizing regardless of the detected device', () => {
    const pointer = lkPointer();
    const result = pointer.set('coarse');
    expect(result).toBe('coarse');
    expect(pointer.kind).toBe('coarse');
    expect(pointer.coarse).toBe(true);
    expect(pointer.touch).toBe(true);
    expect(pointer.mode).toBe('coarse');
    expect(document.documentElement.getAttribute('data-lk-pointer')).toBe('coarse');
    expect(document.documentElement.classList.contains('lk-touch')).toBe(true);
    expect(document.documentElement.classList.contains('lk-no-touch')).toBe(false);
    pointer.destroy();
  });

  it('set("auto") re-detects and resumes live tracking', () => {
    const pointer = lkPointer();
    pointer.set('coarse');
    pointer.set('auto');
    expect(pointer.mode).toBe('auto');
    expect(pointer.kind).toBe('fine');
    pointer.destroy();
  });

  it('fires onChange with the resulting kind and source on set()', () => {
    const onChange = vi.fn();
    const pointer = lkPointer({ onChange });
    onChange.mockClear();
    pointer.set('coarse');
    expect(onChange).toHaveBeenCalledWith('coarse', expect.objectContaining({ source: 'api', component: pointer }));
    pointer.destroy();
  });

  it('set() always re-applies, even to the same resolved kind (forces a fresh attribute write)', () => {
    const onChange = vi.fn();
    const pointer = lkPointer({ onChange });
    onChange.mockClear();
    pointer.set('fine'); // already 'fine', but set() forces a re-apply
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith('fine', expect.objectContaining({ source: 'api' }));
    pointer.destroy();
  });

  it('dispatches a bubbling lk:pointer-change event on the target', () => {
    const handler = vi.fn();
    document.documentElement.addEventListener('lk:pointer-change', handler);
    const pointer = lkPointer();
    pointer.set('coarse');
    expect(handler).toHaveBeenCalled();
    document.documentElement.removeEventListener('lk:pointer-change', handler);
    pointer.destroy();
  });

  it('honours a custom target and attribute, defaulting mode via options', () => {
    const el = document.createElement('div');
    document.body.appendChild(el);
    const pointer = lkPointer({ target: el, attribute: 'data-kind', mode: 'coarse' });
    expect(pointer.kind).toBe('coarse');
    expect(el.getAttribute('data-kind')).toBe('coarse');
    expect(el.classList.contains('lk-touch')).toBe(true);
    pointer.destroy();
    expect(el.hasAttribute('data-kind')).toBe(false);
    expect(el.classList.contains('lk-touch')).toBe(false);
    document.body.removeChild(el);
  });

  it('destroy() restores the previous attribute/classes and stops tracking', () => {
    document.documentElement.setAttribute('data-lk-pointer', 'fine');
    const pointer = lkPointer();
    pointer.set('coarse');
    pointer.destroy();
    expect(document.documentElement.getAttribute('data-lk-pointer')).toBe('fine');
    expect(document.documentElement.classList.contains('lk-touch')).toBe(false);
  });

  it('throws a descriptive error when the target is not found', () => {
    expect(() => lkPointer({ target: '#does-not-exist' })).toThrow(/Look\.lkPointer/);
  });

  it('ignores an invalid set() mode', () => {
    const pointer = lkPointer();
    const result = pointer.set('bogus');
    expect(result).toBe('fine');
    expect(pointer.mode).toBe('auto');
    pointer.destroy();
  });
});
