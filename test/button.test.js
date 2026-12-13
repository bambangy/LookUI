// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Bambang Yudhotomo — LookUI
import { describe, it, expect, vi, afterEach } from 'vitest';
import { lkButton } from '../src/js/components/index.js';

describe('lkButton', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('enhances a button element and applies base props', () => {
    document.body.innerHTML = '<button id="btn">Click</button>';
    const node = document.getElementById('btn');
    const btn = lkButton('#btn');
    expect(node.classList.contains('lk-btn')).toBe(true);
    expect(btn.el).toBe(node);
    expect(btn.enabled).toBe(true);
    btn.destroy();
  });

  it('fires onClick with { component } when clicked', () => {
    document.body.innerHTML = '<button id="btn">Click</button>';
    const onClick = vi.fn();
    const btn = lkButton('#btn', { onClick });
    document.getElementById('btn').click();
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(onClick.mock.calls[0][1].component).toBe(btn);
    btn.destroy();
  });

  it('does not fire onClick while disabled', () => {
    document.body.innerHTML = '<button id="btn">Click</button>';
    const onClick = vi.fn();
    const btn = lkButton('#btn', { onClick });
    btn.enabled = false;
    document.getElementById('btn').click();
    expect(onClick).not.toHaveBeenCalled();
    btn.destroy();
  });

  it('beforeClick can veto the click callback', () => {
    document.body.innerHTML = '<button id="btn">Click</button>';
    const onClick = vi.fn();
    const beforeClick = vi.fn(() => false);
    const btn = lkButton('#btn', { onClick, beforeClick });
    document.getElementById('btn').click();
    expect(beforeClick).toHaveBeenCalled();
    expect(onClick).not.toHaveBeenCalled();
    btn.destroy();
  });

  it('destroy() removes the lk-btn class it added and does not throw', () => {
    document.body.innerHTML = '<button id="btn">Click</button>';
    const node = document.getElementById('btn');
    const btn = lkButton('#btn', { onClick: () => {} });
    expect(() => btn.destroy()).not.toThrow();
    expect(node.classList.contains('lk-btn')).toBe(false);
  });
});
