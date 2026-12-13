// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Bambang Yudhotomo — LookUI
import { describe, it, expect, vi, afterEach } from 'vitest';
import { lkPopupProxy } from '../src/js/composables/popupProxy.js';

describe('lkPopupProxy', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  function makeTrigger() {
    const trigger = document.createElement('button');
    trigger.type = 'button';
    document.body.appendChild(trigger);
    return trigger;
  }

  it('constructs against a real trigger element with the panel closed by default', () => {
    const trigger = makeTrigger();
    const proxy = lkPopupProxy(trigger, { content: 'Hello popup' });
    expect(proxy.isOpen).toBe(false);
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    expect(proxy.panelEl.textContent).toBe('Hello popup');
    proxy.destroy();
  });

  it('show() opens the panel and mounts it into the DOM', () => {
    const trigger = makeTrigger();
    const onShow = vi.fn();
    const proxy = lkPopupProxy(trigger, { content: 'Panel content', onShow });
    proxy.show();
    expect(proxy.isOpen).toBe(true);
    expect(document.body.contains(proxy.el)).toBe(true);
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    expect(onShow).toHaveBeenCalledTimes(1);
    proxy.destroy();
  });

  it('hide() closes the panel and fires onHide with the reason', () => {
    const trigger = makeTrigger();
    const onHide = vi.fn();
    const proxy = lkPopupProxy(trigger, { content: 'x', open: true, onHide });
    expect(proxy.isOpen).toBe(true);
    proxy.hide('manual');
    expect(proxy.isOpen).toBe(false);
    expect(onHide).toHaveBeenCalledWith('manual', proxy);
    proxy.destroy();
  });

  it('clicking the trigger toggles open/closed', () => {
    const trigger = makeTrigger();
    const proxy = lkPopupProxy(trigger, { content: 'x' });
    trigger.click();
    expect(proxy.isOpen).toBe(true);
    trigger.click();
    expect(proxy.isOpen).toBe(false);
    proxy.destroy();
  });

  it('setContent replaces the panel content', () => {
    const trigger = makeTrigger();
    const proxy = lkPopupProxy(trigger, { content: 'first' });
    expect(proxy.panelEl.textContent).toBe('first');
    proxy.setContent('second');
    expect(proxy.panelEl.textContent).toBe('second');
    proxy.destroy();
  });

  it('destroy() hides the panel, removes the layer node, and is safe to call once', () => {
    const trigger = makeTrigger();
    const proxy = lkPopupProxy(trigger, { content: 'x', open: true });
    const el = proxy.el;
    proxy.destroy();
    expect(proxy.isOpen).toBe(false);
    expect(document.body.contains(el)).toBe(false);
    expect(() => proxy.destroy()).not.toThrow();
  });
});
