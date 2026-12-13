// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Bambang Yudhotomo — LookUI
import { describe, it, expect, afterEach } from 'vitest';
import { lkSplitter } from '../src/js/components/splitter.js';

function makeSplitter() {
  const node = document.createElement('div');
  node.innerHTML = `
    <div class="lk-splitter__pane">Left</div>
    <div class="lk-splitter__handle" tabindex="0"></div>
    <div class="lk-splitter__pane">Right</div>
  `;
  document.body.appendChild(node);
  return node;
}

describe('lkSplitter', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('constructs, applies initial sizes, and labels the handle', () => {
    const node = makeSplitter();
    const splitter = lkSplitter(node, { sizes: [30, 70] });

    expect(node.classList.contains('lk-splitter')).toBe(true);
    const panes = node.querySelectorAll('.lk-splitter__pane');
    expect(panes[0].style.flexBasis).toBe('30%');
    expect(panes[1].style.flexBasis).toBe('70%');

    const handle = node.querySelector('.lk-splitter__handle');
    expect(handle.getAttribute('role')).toBe('separator');
    expect(handle.hasAttribute('aria-label')).toBe(true);

    splitter.destroy();
  });

  it('sizes can be read/written through the API', () => {
    const node = makeSplitter();
    const splitter = lkSplitter(node);

    splitter.sizes = [40, 60];
    const panes = node.querySelectorAll('.lk-splitter__pane');
    expect(panes[0].style.flexBasis).toBe('40%');
    expect(panes[1].style.flexBasis).toBe('60%');

    expect(Array.isArray(splitter.sizes)).toBe(true);

    splitter.destroy();
  });

  it('destroy() does not throw and cleans up handle attributes', () => {
    const node = makeSplitter();
    const splitter = lkSplitter(node);
    expect(() => splitter.destroy()).not.toThrow();
    const handle = node.querySelector('.lk-splitter__handle');
    expect(handle.hasAttribute('role')).toBe(false);
    expect(node.classList.contains('lk-splitter')).toBe(false);
  });
});
