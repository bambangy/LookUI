// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Bambang Yudhotomo — LookUI
import { describe, it, expect, vi, afterEach } from 'vitest';
import { lkRating } from '../src/js/components/rating.js';

describe('lkRating', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('auto-creates star items and respects an initial value', () => {
    const root = document.createElement('div');
    document.body.appendChild(root);
    const rating = lkRating(root, { max: 5, value: 2 });
    expect(rating.value).toBe(2);
    expect(root.querySelectorAll('.lk-rating__item').length).toBe(5);
    expect(root.querySelectorAll('.lk-rating__item--active').length).toBe(2);
    rating.destroy();
  });

  it('clicking a star commits the value and fires onChange', () => {
    const root = document.createElement('div');
    document.body.appendChild(root);
    const onChange = vi.fn();
    const rating = lkRating(root, { max: 5, value: 0, onChange });

    const items = root.querySelectorAll('.lk-rating__item');
    items[3].dispatchEvent(new MouseEvent('click', { bubbles: true }));

    expect(rating.value).toBe(4);
    expect(onChange).toHaveBeenCalledWith(4, expect.objectContaining({ source: 'click', prev: 0 }));
    rating.destroy();
  });

  it('destroy() removes auto-created star items without throwing', () => {
    const root = document.createElement('div');
    document.body.appendChild(root);
    const rating = lkRating(root, { max: 5 });
    expect(() => rating.destroy()).not.toThrow();
    expect(root.querySelectorAll('.lk-rating__item').length).toBe(0);
  });
});
