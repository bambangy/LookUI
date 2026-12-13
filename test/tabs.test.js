// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Bambang Yudhotomo — LookUI
import { describe, it, expect, afterEach } from 'vitest';
import { lkTabs } from '../src/js/components/tabs.js';

describe('lkTabs', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('builds tabs/panels from opts.tabs, selects via click, and fires onChange', () => {
    const changes = [];
    const node = document.createElement('ul');
    document.body.appendChild(node);
    const tabs = lkTabs(node, {
      tabs: [
        { name: 'a', title: 'A', content: 'Content A' },
        { name: 'b', title: 'B', content: 'Content B' },
      ],
      onChange: (name, ctx) => changes.push({ name, prev: ctx.prev, source: ctx.source }),
    });

    expect(tabs.active).toBe('a');
    const lis = node.querySelectorAll('li.lk-tabs__tab');
    expect(lis.length).toBe(2);

    lis[1].click();
    expect(tabs.active).toBe('b');
    expect(changes).toEqual([{ name: 'b', prev: 'a', source: 'click' }]);

    const panelA = tabs.panel('a');
    const panelB = tabs.panel('b');
    expect(panelA.hidden).toBe(true);
    expect(panelB.hidden).toBe(false);

    tabs.destroy();
  });

  it('select() moves the active tab programmatically', () => {
    const node = document.createElement('ul');
    document.body.appendChild(node);
    const tabs = lkTabs(node, {
      tabs: [
        { name: 'a', title: 'A', content: 'A' },
        { name: 'b', title: 'B', content: 'B' },
      ],
    });

    tabs.select('b');
    expect(tabs.active).toBe('b');

    tabs.destroy();
  });

  it('destroy() does not throw and removes generated tabs/panels', () => {
    const node = document.createElement('ul');
    document.body.appendChild(node);
    const tabs = lkTabs(node, {
      tabs: [{ name: 'a', title: 'A', content: 'A' }],
    });
    expect(() => tabs.destroy()).not.toThrow();
    expect(node.querySelectorAll('li.lk-tabs__tab').length).toBe(0);
  });
});
