// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Bambang Yudhotomo — LookUI
import { describe, it, expect, afterEach } from 'vitest';
import { lkCard } from '../src/js/components/card.js';

function makeCard({ collapsed } = {}) {
  const node = document.createElement('div');
  node.className = 'lk-card';
  if (collapsed) node.setAttribute('data-collapsed', '');
  node.innerHTML = `
    <div class="lk-card__header">Header</div>
    <div class="lk-card__body">Body content</div>
  `;
  document.body.appendChild(node);
  return node;
}

describe('lkCard', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('constructs, toggles open/closed on header click, and fires onOpen/onClose', () => {
    let opens = 0;
    let closes = 0;
    let lastCloseReason = null;
    const node = makeCard();
    const card = lkCard(node, {
      onOpen: () => { opens += 1; },
      onClose: (reason) => { closes += 1; lastCloseReason = reason; },
    });

    expect(card.expanded).toBe(true);

    const header = node.querySelector('.lk-card__header');
    header.click();
    expect(card.expanded).toBe(false);
    expect(closes).toBe(1);
    expect(lastCloseReason).toBe('header');
    expect(node.classList.contains('lk-card--collapsed')).toBe(true);

    header.click();
    expect(card.expanded).toBe(true);
    expect(opens).toBe(1);

    card.destroy();
  });

  it('starts collapsed when opts.collapsed is true, and open()/close()/toggle() work via the API', () => {
    const node = makeCard();
    const card = lkCard(node, { collapsed: true });
    expect(card.expanded).toBe(false);

    card.open();
    expect(card.expanded).toBe(true);

    card.close();
    expect(card.expanded).toBe(false);

    card.toggle();
    expect(card.expanded).toBe(true);

    card.destroy();
  });

  it('destroy() does not throw and restores the header/panel markup', () => {
    const node = makeCard();
    const card = lkCard(node);
    expect(() => card.destroy()).not.toThrow();

    // The panel wrapper is unwrapped and the header's toggle affordances removed.
    expect(node.querySelector('.lk-card__collapse')).toBeNull();
    expect(node.querySelector('.lk-card__header').classList.contains('lk-card__header--toggle')).toBe(false);
    expect(node.querySelector('.lk-card__body')).not.toBeNull();
  });
});
