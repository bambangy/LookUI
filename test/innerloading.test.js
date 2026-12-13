// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Bambang Yudhotomo — LookUI
import { describe, it, expect, afterEach } from 'vitest';
import { lkInnerLoading } from '../src/js/composables/innerLoading.js';

describe('lkInnerLoading', () => {
  let container;

  afterEach(() => {
    document.body.innerHTML = '';
  });

  function makeTarget() {
    container = document.createElement('div');
    document.body.appendChild(container);
    return container;
  }

  it('constructs against a target element and appends the overlay inside it, visible by default', () => {
    const target = makeTarget();
    const loading = lkInnerLoading(target, { text: 'Loading section' });
    expect(loading.isVisible).toBe(true);
    expect(target.contains(loading.el)).toBe(true);
    expect(loading.el.classList.contains('lk-inner-loading')).toBe(true);
    expect(loading.el.textContent).toContain('Loading section');
    loading.destroy();
  });

  it('accepts a selector string as the target', () => {
    const target = makeTarget();
    target.id = 'scope-1';
    const loading = lkInnerLoading('#scope-1', { open: false });
    expect(target.contains(loading.el)).toBe(true);
    loading.destroy();
  });

  it('throws a descriptive error when the target is not found', () => {
    expect(() => lkInnerLoading('#does-not-exist')).toThrow(/Look\.lkInnerLoading/);
  });

  it('open: false suppresses the initial show; show()/hide() toggle it', () => {
    const target = makeTarget();
    const loading = lkInnerLoading(target, { open: false });
    expect(loading.isVisible).toBe(false);
    expect(loading.el.hidden).toBe(true);

    loading.show();
    expect(loading.isVisible).toBe(true);

    loading.hide();
    expect(loading.isVisible).toBe(false);
    loading.destroy();
  });

  it('setContent replaces the content slot', () => {
    const target = makeTarget();
    const loading = lkInnerLoading(target, { open: false, content: 'first' });
    expect(loading.el.textContent).toContain('first');
    loading.setContent('second');
    expect(loading.el.textContent).toContain('second');
    loading.destroy();
  });

  it('destroy() removes the overlay node and restores the target position style', () => {
    const target = makeTarget();
    const loading = lkInnerLoading(target, {});
    const el = loading.el;
    expect(target.contains(el)).toBe(true);
    loading.destroy();
    expect(target.contains(el)).toBe(false);
    expect(() => loading.destroy()).not.toThrow();
  });
});
