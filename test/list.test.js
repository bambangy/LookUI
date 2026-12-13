// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Bambang Yudhotomo — LookUI
import { describe, it, expect, afterEach } from 'vitest';
import { lkList } from '../src/js/components/list.js';

function makeList() {
  const node = document.createElement('ul');
  node.id = 'nav';
  node.innerHTML = `
    <li class="lk-list-item">
      <span>Dashboard</span>
      <ul class="lk-list-submenu">
        <li class="lk-list-item"><span>Reports</span></li>
        <li class="lk-list-item"><span>Analytics</span></li>
      </ul>
    </li>
    <li class="lk-list-item"><span>Settings</span></li>
  `;
  document.body.appendChild(node);
  return node;
}

function makeFlatList() {
  const node = document.createElement('ul');
  node.id = 'flat';
  node.innerHTML = `
    <li class="lk-list-item"><span>One</span></li>
    <li class="lk-list-item"><span>Two</span></li>
  `;
  document.body.appendChild(node);
  return node;
}

describe('lkList', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('wires a branch item with a submenu and toggles it open/closed on trigger click', () => {
    const toggles = [];
    const node = makeList();
    const list = lkList(node, {
      onToggle: (ctx) => toggles.push({ open: ctx.open, origin: ctx.origin }),
    });

    expect(list.branches.length).toBe(1);
    const branchItem = node.querySelector('.lk-list-item--branch');
    expect(branchItem).not.toBeNull();

    const trigger = branchItem.querySelector('.lk-list-item__trigger');
    expect(trigger).not.toBeNull();
    expect(trigger.getAttribute('aria-expanded')).toBe('false');

    trigger.click();
    expect(branchItem.classList.contains('lk-list-item--open')).toBe(true);
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    expect(toggles.some((t) => t.open === true && t.origin === 'click')).toBe(true);

    trigger.click();
    expect(branchItem.classList.contains('lk-list-item--open')).toBe(false);

    expect(() => list.destroy()).not.toThrow();
  });

  it('open()/close()/toggle() API control a branch by its item element', () => {
    const node = makeList();
    const list = lkList(node);
    const branchItem = node.querySelector('.lk-list-item--branch');

    expect(list.open(branchItem)).toBe(true);
    expect(branchItem.classList.contains('lk-list-item--open')).toBe(true);

    expect(list.close(branchItem)).toBe(true);
    expect(branchItem.classList.contains('lk-list-item--open')).toBe(false);
  });

  it('destroy() does not throw and unwraps generated markup for a list with no branches', () => {
    const node = makeFlatList();
    const list = lkList(node);
    expect(() => list.destroy()).not.toThrow();
    expect(node.querySelector('.lk-list-item--branch')).toBeNull();
    expect(node.querySelector('.lk-collapse')).toBeNull();
  });

  it('destroy() does not throw for a list with at least one branch', () => {
    const node = makeList();
    const list = lkList(node);
    expect(() => list.destroy()).not.toThrow();
  });
});
