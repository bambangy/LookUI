// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Bambang Yudhotomo — LookUI
import { describe, it, expect, vi, afterEach } from 'vitest';
import { lkDate } from '../src/js/composables/date.js';

describe('lkDate', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('constructs against a trigger input and destroys without error', () => {
    const input = document.createElement('input');
    document.body.appendChild(input);
    const date = lkDate(input, {});
    expect(date.el).toBeTruthy();
    expect(() => date.destroy()).not.toThrow();
  });

  it('builds a value correctly when set programmatically', () => {
    const input = document.createElement('input');
    document.body.appendChild(input);
    const date = lkDate(input, {});
    date.value = new Date(2024, 5, 15); // June 15, 2024
    expect(date.value.getFullYear()).toBe(2024);
    expect(date.value.getMonth()).toBe(5);
    expect(date.value.getDate()).toBe(15);
    date.destroy();
  });

  it('display() and iso() return strings reflecting the value', () => {
    const input = document.createElement('input');
    document.body.appendChild(input);
    const date = lkDate(input, {});
    date.value = new Date(2024, 5, 15);
    expect(typeof date.display()).toBe('string');
    expect(date.display().length).toBeGreaterThan(0);
    expect(date.iso()).toBe('2024-06-15');
    date.destroy();
  });

  it('opening the panel and clicking a day cell sets the value and fires onChange with source "pick"', () => {
    const input = document.createElement('input');
    document.body.appendChild(input);
    const onChange = vi.fn();
    const date = lkDate(input, { value: new Date(2024, 5, 15), onChange });

    date.open();
    expect(date.isOpen).toBe(true);

    const dayBtn = date.panelEl.querySelector('.lk-date__day[data-date="2024-06-20"]');
    expect(dayBtn).toBeTruthy();
    dayBtn.click();

    expect(onChange).toHaveBeenCalled();
    const [value, ctx] = onChange.mock.calls[onChange.mock.calls.length - 1];
    expect(ctx.source).toBe('pick');
    expect(value.getDate()).toBe(20);

    date.destroy();
  });

  it('setMonth/next/prevMonth and destroy() do not throw', () => {
    const input = document.createElement('input');
    document.body.appendChild(input);
    const date = lkDate(input, {});
    expect(() => {
      date.setMonth(new Date(2025, 0, 1));
      date.nextMonth();
      date.prevMonth();
    }).not.toThrow();
    date.destroy();
  });
});
