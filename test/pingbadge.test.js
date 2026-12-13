// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Bambang Yudhotomo — LookUI
import { describe, it, expect, afterEach } from 'vitest';
import { lkPingBadge } from '../src/js/composables/pingBadge.js';

describe('lkPingBadge', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('attaches a badge wrapper to the target and shows it by default', () => {
    const target = document.createElement('div');
    document.body.appendChild(target);
    const badge = lkPingBadge(target);

    expect(target.contains(badge.el)).toBe(true);
    expect(badge.el.classList.contains('lk-ping-badge')).toBe(true);
    expect(badge.isVisible).toBe(true);

    badge.destroy();
  });

  it('setCount switches the dot to a numeric pill', () => {
    const target = document.createElement('div');
    document.body.appendChild(target);
    const badge = lkPingBadge(target, { count: null });

    const dot = badge.el.querySelector('.lk-badge--dot');
    expect(dot.textContent).toBe('');

    badge.setCount(5);
    expect(dot.textContent).toBe('5');

    badge.setCount(150);
    expect(dot.textContent).toBe('99+');

    badge.destroy();
  });

  it('show() and hide() toggle isVisible', () => {
    const target = document.createElement('div');
    document.body.appendChild(target);
    const badge = lkPingBadge(target, { open: false });

    expect(badge.isVisible).toBe(false);
    badge.show();
    expect(badge.isVisible).toBe(true);
    badge.hide();
    expect(badge.isVisible).toBe(false);

    badge.destroy();
  });

  it('destroy() removes the badge element and does not throw when called twice', () => {
    const target = document.createElement('div');
    document.body.appendChild(target);
    const badge = lkPingBadge(target);

    expect(() => badge.destroy()).not.toThrow();
    expect(target.contains(badge.el)).toBe(false);
    expect(() => badge.destroy()).not.toThrow();
  });

  it('throws a descriptive error when the target is missing', () => {
    expect(() => lkPingBadge('#does-not-exist')).toThrow(/Look\.lkPingBadge/);
  });
});
