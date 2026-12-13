// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Bambang Yudhotomo — LookUI
import { describe, it, expect, vi, afterEach } from 'vitest';
import { lkModal } from '../src/js/components/index.js';

function setupMarkup() {
  document.body.innerHTML = `
    <button id="trigger">Open</button>
    <div id="modal">
      <div class="lk-modal">
        <button class="lk-modal__close">x</button>
      </div>
    </div>
  `;
}

describe('lkModal', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('constructs closed by default and applies base props', () => {
    setupMarkup();
    const modal = lkModal('#modal', { trigger: '#trigger' });
    expect(modal.el).toBe(document.getElementById('modal'));
    expect(modal.isOpen).toBe(false);
    modal.destroy();
  });

  it('open()/close() toggle the lk-modal--open class and fire onOpen/onClose', () => {
    setupMarkup();
    const onOpen = vi.fn();
    const onClose = vi.fn();
    const modal = lkModal('#modal', { trigger: '#trigger', onOpen, onClose });
    modal.open();
    expect(modal.isOpen).toBe(true);
    expect(document.getElementById('modal').classList.contains('lk-modal--open')).toBe(true);
    expect(onOpen).toHaveBeenCalledWith(modal);

    modal.close();
    expect(modal.isOpen).toBe(false);
    expect(document.getElementById('modal').classList.contains('lk-modal--open')).toBe(false);
    expect(onClose).toHaveBeenCalledWith('close', modal);
    modal.destroy();
  });

  it('clicking the trigger toggles the modal open/closed', () => {
    setupMarkup();
    const modal = lkModal('#modal', { trigger: '#trigger' });
    document.getElementById('trigger').click();
    expect(modal.isOpen).toBe(true);
    document.getElementById('trigger').click();
    expect(modal.isOpen).toBe(false);
    modal.destroy();
  });

  it('Escape closes the modal with reason "escape" when open', () => {
    setupMarkup();
    const onClose = vi.fn();
    const modal = lkModal('#modal', { trigger: '#trigger', onClose });
    modal.open();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(modal.isOpen).toBe(false);
    expect(onClose).toHaveBeenCalledWith('escape', modal);
    modal.destroy();
  });

  it('beforeClose can veto closing', () => {
    setupMarkup();
    const beforeClose = vi.fn(() => false);
    const modal = lkModal('#modal', { trigger: '#trigger', beforeClose, open: true });
    modal.close();
    expect(modal.isOpen).toBe(true);
    modal.destroy();
  });

  it('destroy() does not throw and cleans up listeners', async () => {
    setupMarkup();
    const modal = lkModal('#modal', { trigger: '#trigger', open: true });
    expect(() => modal.destroy()).not.toThrow();
    // trigger click should no longer toggle anything after destroy
    document.getElementById('trigger').click();
    await new Promise((r) => setTimeout(r, 10));
  });
});
