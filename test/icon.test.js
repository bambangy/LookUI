// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Bambang Yudhotomo — LookUI
import { describe, it, expect, afterEach } from 'vitest';
import { lkIcon, lkIcons, LOOK_ICON_NAMES } from '../src/js/components/icon.js';

describe('lkIcon', () => {
  afterEach(() => {
    lkIcons.reset();
    document.body.innerHTML = '';
  });

  it('creates an icon element with the right root classes', () => {
    const el = lkIcon('close');
    expect(el.tagName).toBe('SPAN');
    expect(el.classList.contains('lk-icon')).toBe(true);
    expect(el.classList.contains('lk-icon--close')).toBe(true);
    expect(el.getAttribute('aria-hidden')).toBe('true');
  });

  it('applies size/color modifiers and an accessible label', () => {
    const el = lkIcon('star', { size: 'lg', color: 'primary', label: 'Favorite' });
    expect(el.classList.contains('lk-icon--lg')).toBe(true);
    expect(el.classList.contains('lk-icon--primary')).toBe(true);
    expect(el.getAttribute('role')).toBe('img');
    expect(el.getAttribute('aria-label')).toBe('Favorite');
  });

  it('LOOK_ICON_NAMES lists the default glyph set', () => {
    expect(Array.isArray(LOOK_ICON_NAMES)).toBe(true);
    expect(LOOK_ICON_NAMES.length).toBeGreaterThan(0);
    expect(LOOK_ICON_NAMES).toContain('close');
  });
});

describe('lkIcons registry', () => {
  afterEach(() => {
    lkIcons.reset();
    document.body.innerHTML = '';
  });

  it('register()/has()/names()/get()/unregister() manage custom glyphs', () => {
    expect(lkIcons.has('rocket')).toBe(false);

    lkIcons.register('rocket', '<svg viewBox="0 0 24 24"><path d="M0 0h24v24H0z"/></svg>');
    expect(lkIcons.has('rocket')).toBe(true);
    expect(lkIcons.names()).toContain('rocket');
    expect(lkIcons.get('rocket')).toContain('url(');

    // Runtime registration injects a style rule overriding the glyph.
    const style = document.getElementById('lk-icon-registry');
    expect(style).not.toBeNull();
    expect(style.textContent).toContain('lk-icon--rocket');

    lkIcons.unregister('rocket');
    expect(lkIcons.has('rocket')).toBe(false);
  });

  it('reset() clears every registered glyph without throwing', () => {
    lkIcons.register('a', '<svg></svg>');
    lkIcons.register('b', '<svg></svg>');
    expect(() => lkIcons.reset()).not.toThrow();
    expect(lkIcons.names()).toEqual([]);
  });
});
