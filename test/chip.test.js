// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Bambang Yudhotomo — LookUI
import { describe, it, expect, vi, afterEach } from 'vitest';
import { lkChip } from '../src/js/components/chip.js';

describe('lkChip', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('constructs from bare markup, moving loose text into a label span', () => {
    const root = document.createElement('span');
    root.textContent = 'My Chip';
    document.body.appendChild(root);
    const chip = lkChip(root, {});
    expect(chip.label).toBe('My Chip');
    expect(root.querySelector('.lk-chip__label')).not.toBeNull();
    chip.destroy();
  });

  it('clicking the remove button removes the chip and fires onRemove', async () => {
    const root = document.createElement('span');
    document.body.appendChild(root);
    const onRemove = vi.fn();
    const chip = lkChip(root, { label: 'Removable', removable: true, onRemove });

    const closeBtn = root.querySelector('.lk-chip__close');
    expect(closeBtn).not.toBeNull();
    closeBtn.dispatchEvent(new MouseEvent('click', { bubbles: true }));

    expect(onRemove).toHaveBeenCalledWith(chip);
    // allow the (possibly zero-duration) leave timer to fire
    await new Promise((r) => setTimeout(r, 50));
    expect(document.body.contains(root)).toBe(false);
  });

  it('destroy() does not throw', () => {
    const root = document.createElement('span');
    document.body.appendChild(root);
    const chip = lkChip(root, { label: 'X' });
    expect(() => chip.destroy()).not.toThrow();
  });
});
