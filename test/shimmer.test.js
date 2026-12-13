// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Bambang Yudhotomo — LookUI
import { describe, it, expect, afterEach } from 'vitest';
import { lkShimmer } from '../src/js/composables/shimmer.js';

describe('lkShimmer', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('attaches an overlay to the target and is visible by default', () => {
    const target = document.createElement('div');
    document.body.appendChild(target);
    const shimmer = lkShimmer(target);

    expect(target.contains(shimmer.el)).toBe(true);
    expect(shimmer.el.classList.contains('lk-shimmer-overlay')).toBe(true);
    expect(shimmer.isVisible).toBe(true);

    shimmer.destroy();
  });

  it('show() and hide() toggle isVisible', () => {
    const target = document.createElement('div');
    document.body.appendChild(target);
    const shimmer = lkShimmer(target, { open: false });

    expect(shimmer.isVisible).toBe(false);
    shimmer.show();
    expect(shimmer.isVisible).toBe(true);
    shimmer.hide();
    expect(shimmer.isVisible).toBe(false);

    shimmer.destroy();
  });

  it('destroy() removes the overlay and does not throw when called twice', () => {
    const target = document.createElement('div');
    document.body.appendChild(target);
    const shimmer = lkShimmer(target);

    expect(() => shimmer.destroy()).not.toThrow();
    expect(target.contains(shimmer.el)).toBe(false);
    expect(() => shimmer.destroy()).not.toThrow();
  });

  it('throws a descriptive error when the target is missing', () => {
    expect(() => lkShimmer('#does-not-exist')).toThrow(/Look\.lkShimmer/);
  });
});
