// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Bambang Yudhotomo — LookUI
import { describe, it, expect, vi, afterEach } from 'vitest';
import { lkTree } from '../src/js/composables/tree.js';

describe('lkTree', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('constructs with a small nested items array inside an empty container', () => {
    const host = document.createElement('div');
    document.body.appendChild(host);
    const tree = lkTree(host, {
      items: [
        { text: 'src', children: [{ text: 'index.js' }] },
        { text: 'README.md' },
      ],
    });
    expect(tree.el).toBeTruthy();
    expect(tree.nodes.length).toBe(2);
    expect(() => tree.destroy()).not.toThrow();
  });

  it('selectable: toggling selection fires onChange, expand/collapse fires onToggle', () => {
    const host = document.createElement('div');
    document.body.appendChild(host);
    const onChange = vi.fn();
    const onToggle = vi.fn();
    const tree = lkTree(host, {
      items: [
        { text: 'src', children: [{ text: 'index.js' }] },
        { text: 'README.md' },
      ],
      selectable: 'single',
      onChange,
      onToggle,
    });

    const srcNode = tree.find((r) => r.text === 'src');
    expect(srcNode).toBeTruthy();
    expect(srcNode.expanded).toBe(false);

    tree.expand(srcNode);
    expect(onToggle).toHaveBeenCalledTimes(1);
    expect(srcNode.expanded).toBe(true);

    tree.select(srcNode);
    expect(onChange).toHaveBeenCalledTimes(1);
    const [value, ctx] = onChange.mock.calls[0];
    expect(value).toBe(srcNode.value);
    expect(ctx.source).toBe('api');
    expect(tree.getSelected()).toEqual([srcNode]);

    tree.collapse(srcNode);
    expect(onToggle).toHaveBeenCalledTimes(2);
    expect(srcNode.expanded).toBe(false);

    expect(() => tree.destroy()).not.toThrow();
  });

  it('a row click toggles expand/collapse on a branch', () => {
    const host = document.createElement('div');
    document.body.appendChild(host);
    const tree = lkTree(host, {
      items: [{ text: 'src', children: [{ text: 'index.js' }] }],
    });
    const srcNode = tree.find((r) => r.text === 'src');
    expect(srcNode.expanded).toBe(false);
    srcNode.rowEl.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    expect(srcNode.expanded).toBe(true);
    tree.destroy();
  });
});
