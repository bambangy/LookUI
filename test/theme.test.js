// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Bambang Yudhotomo — LookUI
import { describe, it, expect, afterEach } from 'vitest';
import { lkTheme } from '../src/js/composables/theme.js';

describe('lkTheme', () => {
  afterEach(() => {
    document.body.innerHTML = '';
    document.documentElement.removeAttribute('data-theme');
    document.documentElement.style.colorScheme = '';
    try { localStorage.clear(); } catch { /* ignore */ }
  });

  it('constructs on a target element, set()/toggle()/cycle() update the resolved theme, then destroys without error', async () => {
    const target = document.createElement('div');
    document.body.appendChild(target);

    const theme = lkTheme({ target, default: 'light', persist: false });
    expect(theme.mode).toBe('light');
    expect(theme.resolved).toBe('light');
    expect(target.getAttribute('data-theme')).toBe('light');

    const ok = await theme.set('dark');
    expect(ok).toBe(true);
    expect(theme.resolved).toBe('dark');
    expect(target.getAttribute('data-theme')).toBe('dark');

    await theme.toggle();
    expect(theme.resolved).toBe('light');

    await theme.cycle();
    expect(theme.resolved).toBe('dark'); // light -> dark -> system(->light, mq undefined in jsdom)

    expect(() => theme.destroy()).not.toThrow();
  });

  it('persists the chosen mode to localStorage under storageKey and round-trips on a new instance', async () => {
    const target = document.createElement('div');
    document.body.appendChild(target);

    const key = 'lk-theme-test';
    const theme = lkTheme({ target, default: 'light', storageKey: key, persist: true });
    await theme.set('dark');
    expect(localStorage.getItem(key)).toBe('dark');
    theme.destroy();

    const theme2 = lkTheme({ target, default: 'light', storageKey: key, persist: true });
    expect(theme2.mode).toBe('dark');
    theme2.destroy();
  });
});
