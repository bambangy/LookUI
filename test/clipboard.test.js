// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Bambang Yudhotomo — LookUI
import { describe, it, expect, vi, afterEach } from 'vitest';
import { lkClipboard } from '../src/js/composables/clipboard.js';

describe('lkClipboard', () => {
  afterEach(() => {
    document.body.innerHTML = '';
    try { delete navigator.clipboard; } catch { /* ignore */ }
  });

  it('constructs on a button and exposes el/text/copy/destroy', () => {
    const btn = document.createElement('button');
    document.body.appendChild(btn);
    const comp = lkClipboard(btn, { text: 'hello' });
    expect(comp.el).toBe(btn);
    expect(typeof comp.copy).toBe('function');
    expect(typeof comp.destroy).toBe('function');
    comp.destroy();
  });

  it('copies via navigator.clipboard.writeText when available and fires onCopy', async () => {
    const writeText = vi.fn(() => Promise.resolve());
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    const btn = document.createElement('button');
    document.body.appendChild(btn);
    const onCopy = vi.fn();
    const comp = lkClipboard(btn, { text: 'copy-me', onCopy, feedback: 'none' });

    const ok = await comp.copy();
    expect(ok).toBe(true);
    expect(writeText).toHaveBeenCalledWith('copy-me');
    expect(onCopy).toHaveBeenCalledWith('copy-me', expect.objectContaining({ source: 'api' }));
    expect(btn.classList.contains('is-copied')).toBe(true);

    comp.destroy();
  });

  it('falls back to execCommand without throwing when the Clipboard API is unavailable', async () => {
    const btn = document.createElement('button');
    document.body.appendChild(btn);
    const onError = vi.fn();
    const comp = lkClipboard(btn, { text: 'fallback-text', onError, feedback: 'none' });

    await expect(comp.copy()).resolves.toEqual(expect.any(Boolean));

    comp.destroy();
  });

  it('click on the trigger runs the copy flow', async () => {
    const writeText = vi.fn(() => Promise.resolve());
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    const btn = document.createElement('button');
    document.body.appendChild(btn);
    const onCopy = vi.fn();
    const comp = lkClipboard(btn, { text: 'clicked', onCopy, feedback: 'tip' });

    btn.click();
    await new Promise((r) => setTimeout(r, 0));
    await new Promise((r) => setTimeout(r, 0));

    expect(onCopy).toHaveBeenCalled();
    comp.destroy();
  });

  it('destroy() does not throw and cleans up', () => {
    const btn = document.createElement('button');
    document.body.appendChild(btn);
    const comp = lkClipboard(btn, { text: 'x' });
    expect(() => comp.destroy()).not.toThrow();
    expect(() => comp.destroy()).not.toThrow();
  });
});
