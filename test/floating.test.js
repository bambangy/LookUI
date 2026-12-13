// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Bambang Yudhotomo — LookUI
import { describe, it, expect, vi, afterEach } from 'vitest';
import { lkFloating } from '../src/js/composables/floating.js';

describe('lkFloating', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('mounts into document.body with the default corner position and visible by default', () => {
    const floating = lkFloating({ content: 'Hi there' });
    expect(floating.el.isConnected).toBe(true);
    expect(document.body.contains(floating.el)).toBe(true);
    expect(floating.el.classList.contains('lk-floating--bottom-right')).toBe(true);
    expect(floating.position).toBe('bottom-right');
    expect(floating.visible).toBe(true);
    expect(floating.el.hidden).toBe(false);
    expect(floating.el.textContent).toBe('Hi there');
    floating.destroy();
  });

  it('mounts into a custom container when given one', () => {
    const container = document.createElement('div');
    document.body.appendChild(container);
    const floating = lkFloating({ container, content: 'x' });
    expect(container.contains(floating.el)).toBe(true);
    floating.destroy();
  });

  it('show()/hide()/toggle() update visibility and fire onShow/onHide', () => {
    const onShow = vi.fn();
    const onHide = vi.fn();
    const floating = lkFloating({ visible: false, content: 'x', onShow, onHide });
    expect(floating.visible).toBe(false);
    expect(floating.el.hidden).toBe(true);

    floating.show();
    expect(floating.visible).toBe(true);
    expect(floating.el.hidden).toBe(false);
    expect(onShow).toHaveBeenCalledTimes(1);

    floating.hide('api');
    expect(floating.visible).toBe(false);
    expect(onHide).toHaveBeenCalledWith('api', floating);

    floating.toggle();
    expect(floating.visible).toBe(true);
    floating.toggle();
    expect(floating.visible).toBe(false);

    floating.destroy();
  });

  it('setContent replaces the rendered content', () => {
    const floating = lkFloating({ content: 'first' });
    expect(floating.el.textContent).toBe('first');
    floating.setContent({ content: 'second' });
    expect(floating.el.textContent).toBe('second');
    floating.destroy();
  });

  it('position setter switches the corner class', () => {
    const floating = lkFloating({ content: 'x' });
    floating.position = 'top-left';
    expect(floating.position).toBe('top-left');
    expect(floating.el.classList.contains('lk-floating--top-left')).toBe(true);
    expect(floating.el.classList.contains('lk-floating--bottom-right')).toBe(false);
    floating.destroy();
  });

  it('destroy() removes the mounted node from the DOM', () => {
    const floating = lkFloating({ content: 'x' });
    const el = floating.el;
    expect(document.body.contains(el)).toBe(true);
    floating.destroy();
    expect(document.body.contains(el)).toBe(false);
    // destroy is idempotent
    expect(() => floating.destroy()).not.toThrow();
  });
});
