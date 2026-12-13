// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Bambang Yudhotomo — LookUI
import { describe, it, expect, vi, afterEach } from 'vitest';
import { lkToast } from '../src/js/composables/toast.js';

describe('lkToast', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('renders into a position container with title/message and is open', () => {
    const toast = lkToast({ title: 'Saved', message: 'Your changes were saved.', duration: 0 });

    expect(toast.isOpen).toBe(true);
    expect(toast.el.classList.contains('lk-toast')).toBe(true);
    expect(toast.el.textContent).toContain('Saved');
    expect(toast.el.textContent).toContain('Your changes were saved.');
    expect(document.querySelector('.lk-toast-container--top-right')).toBeTruthy();

    toast.close();
  });

  it('close() flips isOpen immediately and fires onClose after the exit animation', async () => {
    const onClose = vi.fn();
    const toast = lkToast({ message: 'Bye', duration: 0, onClose });

    toast.close('manual', 'api');
    expect(toast.isOpen).toBe(false);

    await new Promise((r) => setTimeout(r, 400));
    expect(onClose).toHaveBeenCalledWith('manual', toast);
    expect(document.body.contains(toast.el)).toBe(false);
  });

  it('clicking the dismiss button closes the toast with reason "dismiss"', async () => {
    const onClose = vi.fn();
    const toast = lkToast({ message: 'Dismiss me', duration: 0, onClose, dismissible: true });

    const closeBtn = toast.el.querySelector('.lk-toast__close');
    expect(closeBtn).toBeTruthy();
    closeBtn.click();

    expect(toast.isOpen).toBe(false);
    await new Promise((r) => setTimeout(r, 400));
    expect(onClose).toHaveBeenCalledWith('dismiss', toast);
  });

  it('update() replaces the title/message content', () => {
    const toast = lkToast({ title: 'A', message: 'B', duration: 0 });
    toast.update({ title: 'A2', message: 'B2' });
    expect(toast.el.textContent).toContain('A2');
    expect(toast.el.textContent).toContain('B2');
    toast.close();
  });

  it('beforeClose can veto a close request', () => {
    const toast = lkToast({ message: 'Stay', duration: 0, beforeClose: () => false });
    toast.close('manual', 'api');
    expect(toast.isOpen).toBe(true);
  });
});
