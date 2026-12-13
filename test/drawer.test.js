// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Bambang Yudhotomo — LookUI
import { describe, it, expect, vi, afterEach } from 'vitest';
import { lkDrawer } from '../src/js/composables/drawer.js';

describe('lkDrawer', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('with open: false stays closed until open() is called', () => {
    const drawer = lkDrawer({ open: false, title: 'Edit profile', content: 'Body text' });
    expect(drawer.isOpen).toBe(false);
    expect(drawer.el.hidden).toBe(true);
    expect(document.body.contains(drawer.el)).toBe(true);
    expect(drawer.titleEl.textContent).toBe('Edit profile');
    expect(drawer.bodyEl.textContent).toBe('Body text');

    drawer.open();
    expect(drawer.isOpen).toBe(true);
    expect(drawer.el.hidden).toBe(false);
    drawer.destroy();
  });

  it('defaults to modal, right side, md size and opens immediately when open is not false', () => {
    const drawer = lkDrawer({ content: 'x' });
    expect(drawer.isOpen).toBe(true);
    expect(drawer.side).toBe('right');
    expect(drawer.el.classList.contains('lk-drawer--modal')).toBe(true);
    expect(drawer.el.classList.contains('lk-drawer--right')).toBe(true);
    expect(drawer.el.classList.contains('lk-drawer--md')).toBe(true);
    drawer.destroy();
  });

  it('modal: false renders a non-blocking panel with no backdrop', () => {
    const drawer = lkDrawer({ open: false, modal: false, content: 'x' });
    expect(drawer.el.classList.contains('lk-drawer--inline')).toBe(true);
    expect(drawer.el.querySelector('.lk-drawer__backdrop')).toBeNull();
    drawer.destroy();
  });

  it('toggle() flips open/closed', () => {
    const drawer = lkDrawer({ open: false, content: 'x' });
    drawer.toggle();
    expect(drawer.isOpen).toBe(true);
    drawer.toggle();
    expect(drawer.isOpen).toBe(false);
    drawer.destroy();
  });

  it('close() runs the beforeClose guard with the given reason, and onClose fires on success', () => {
    const beforeClose = vi.fn(() => true);
    const onClose = vi.fn();
    const drawer = lkDrawer({ open: false, content: 'x', beforeClose, onClose });
    drawer.open();
    drawer.close('button');
    expect(beforeClose).toHaveBeenCalledWith('button', expect.objectContaining({ source: 'api' }));
    expect(onClose).toHaveBeenCalledWith('button', drawer);
    expect(drawer.isOpen).toBe(false);
    drawer.destroy();
  });

  it('beforeClose returning false vetoes the close', () => {
    const drawer = lkDrawer({ open: false, content: 'x', beforeClose: () => false });
    drawer.open();
    drawer.close('escape');
    expect(drawer.isOpen).toBe(true);
    drawer.destroy();
  });

  it('the close button in the header closes the drawer with reason "close"', () => {
    const onClose = vi.fn();
    const drawer = lkDrawer({ open: false, content: 'x', onClose });
    drawer.open();
    drawer.el.querySelector('.lk-drawer__close').click();
    expect(onClose).toHaveBeenCalledWith('close', drawer);
    expect(drawer.isOpen).toBe(false);
    drawer.destroy();
  });

  it('clicking the backdrop closes with reason "backdrop" by default', () => {
    const onClose = vi.fn();
    const drawer = lkDrawer({ open: false, content: 'x', onClose });
    drawer.open();
    const backdrop = drawer.el.querySelector('.lk-drawer__backdrop');
    backdrop.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    expect(onClose).toHaveBeenCalledWith('backdrop', drawer);
    drawer.destroy();
  });

  it('setTitle/setContent update the rendered header and body', () => {
    const drawer = lkDrawer({ open: false, title: 'Original', content: 'Original body' });
    drawer.setTitle('Updated');
    expect(drawer.titleEl.textContent).toBe('Updated');
    drawer.setContent('Updated body');
    expect(drawer.bodyEl.textContent).toBe('Updated body');
    drawer.destroy();
  });

  it('renders footer buttons and closes on click when closes: true', () => {
    const onClick = vi.fn();
    const drawer = lkDrawer({
      open: false,
      content: 'x',
      buttons: [
        { text: 'Cancel', closes: true },
        { text: 'Save', type: 'primary', onClick },
      ],
    });
    drawer.open();
    const buttons = drawer.footerEl.querySelectorAll('button');
    expect(buttons.length).toBe(2);
    buttons[0].click();
    expect(drawer.isOpen).toBe(false);
    drawer.destroy();
  });

  it('destroy() removes the root node from the DOM, fires onDestroy, and is idempotent', () => {
    const onDestroy = vi.fn();
    const drawer = lkDrawer({ open: false, content: 'x', onDestroy });
    const el = drawer.el;
    drawer.destroy();
    expect(document.body.contains(el)).toBe(false);
    expect(onDestroy).toHaveBeenCalledTimes(1);
    expect(() => drawer.destroy()).not.toThrow();
  });
});
