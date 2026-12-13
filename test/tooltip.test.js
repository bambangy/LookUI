// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Bambang Yudhotomo — LookUI
import { describe, it, expect, afterEach } from 'vitest';
import { lkTooltip } from '../src/js/components/tooltip.js';

function buildTooltip() {
  const root = document.createElement('div');
  root.className = 'lk-tooltip';
  const trigger = document.createElement('button');
  trigger.textContent = 'Hover me';
  root.appendChild(trigger);
  document.body.appendChild(root);
  return root;
}

describe('lkTooltip', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('auto-creates the content element from opts.content', () => {
    const root = buildTooltip();
    const tooltip = lkTooltip(root, { content: 'Hello tip' });
    expect(tooltip.content).toBe('Hello tip');
    expect(root.querySelector('.lk-tooltip__content')).not.toBeNull();
    tooltip.destroy();
  });

  it('show()/hide() toggle the lk-tooltip--open class', () => {
    const root = buildTooltip();
    const tooltip = lkTooltip(root, { content: 'Hi' });
    expect(root.classList.contains('lk-tooltip--open')).toBe(false);
    tooltip.show();
    expect(root.classList.contains('lk-tooltip--open')).toBe(true);
    tooltip.hide();
    expect(root.classList.contains('lk-tooltip--open')).toBe(false);
    tooltip.destroy();
  });

  it('destroy() removes the auto-created content element', () => {
    const root = buildTooltip();
    const tooltip = lkTooltip(root, { content: 'Hi' });
    expect(() => tooltip.destroy()).not.toThrow();
    expect(root.querySelector('.lk-tooltip__content')).toBeNull();
  });
});
