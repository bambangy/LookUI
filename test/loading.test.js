// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Bambang Yudhotomo — LookUI
import { describe, it, expect, vi, afterEach } from 'vitest';
import { lkLoading } from '../src/js/composables/loading.js';

describe('lkLoading', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('opens immediately by default and mounts a fullscreen overlay', () => {
    const loading = lkLoading({ text: 'Please wait' });
    expect(loading.isVisible).toBe(true);
    expect(document.body.contains(loading.el)).toBe(true);
    expect(loading.el.classList.contains('lk-loading-overlay')).toBe(true);
    expect(loading.el.textContent).toContain('Please wait');
    loading.destroy();
  });

  it('open: false suppresses the initial show', () => {
    const loading = lkLoading({ open: false });
    expect(loading.isVisible).toBe(false);
    expect(loading.el.hidden).toBe(true);
    loading.destroy();
  });

  it('show()/hide() toggle visibility and fire onShow/onHide', () => {
    const onShow = vi.fn();
    const onHide = vi.fn();
    const loading = lkLoading({ open: false, onShow, onHide });
    loading.show();
    expect(loading.isVisible).toBe(true);
    expect(onShow).toHaveBeenCalledTimes(1);
    loading.hide('api');
    expect(loading.isVisible).toBe(false);
    expect(onHide).toHaveBeenCalledWith('api', loading);
    loading.destroy();
  });

  it('setContent replaces the extra content slot', () => {
    const loading = lkLoading({ open: false, content: 'first' });
    expect(loading.el.textContent).toContain('first');
    loading.setContent('second');
    expect(loading.el.textContent).toContain('second');
    expect(loading.el.textContent).not.toContain('first');
    loading.destroy();
  });

  it('destroy() removes the overlay from the DOM and is idempotent', () => {
    const loading = lkLoading({});
    const el = loading.el;
    expect(document.body.contains(el)).toBe(true);
    loading.destroy();
    expect(document.body.contains(el)).toBe(false);
    expect(() => loading.destroy()).not.toThrow();
  });
});
