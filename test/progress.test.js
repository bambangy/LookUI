// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Bambang Yudhotomo — LookUI
import { describe, it, expect, afterEach } from 'vitest';
import { lkProgress } from '../src/js/components/progress.js';

function makeProgress() {
  const node = document.createElement('div');
  node.innerHTML = `
    <div class="lk-progress__bar"></div>
    <div class="lk-progress__label"></div>
  `;
  document.body.appendChild(node);
  return node;
}

describe('lkProgress', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('constructs with an initial value and reflects it in the bar width + aria attrs', () => {
    const node = makeProgress();
    const progress = lkProgress(node, { value: 25, max: 100 });

    expect(node.getAttribute('role')).toBe('progressbar');
    expect(node.getAttribute('aria-valuenow')).toBe('25');
    expect(node.querySelector('.lk-progress__bar').style.width).toBe('25%');

    progress.value = 80;
    expect(node.getAttribute('aria-valuenow')).toBe('80');
    expect(node.querySelector('.lk-progress__bar').style.width).toBe('80%');

    progress.destroy();
  });

  it('toggles indeterminate mode', () => {
    const node = makeProgress();
    const progress = lkProgress(node, { value: 10 });

    progress.indeterminate = true;
    expect(node.classList.contains('lk-progress--indeterminate')).toBe(true);
    expect(node.hasAttribute('aria-valuenow')).toBe(false);

    progress.indeterminate = false;
    expect(node.classList.contains('lk-progress--indeterminate')).toBe(false);

    progress.destroy();
  });

  it('destroy() does not throw and cleans up attributes', () => {
    const node = makeProgress();
    const progress = lkProgress(node);
    expect(() => progress.destroy()).not.toThrow();
    expect(node.classList.contains('lk-progress')).toBe(false);
    expect(node.hasAttribute('role')).toBe(false);
  });
});
