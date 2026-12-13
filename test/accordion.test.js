// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Bambang Yudhotomo — LookUI
import { describe, it, expect, afterEach } from 'vitest';
import { lkAccordion } from '../src/js/components/accordion.js';

function makeAccordion() {
  const node = document.createElement('div');
  node.id = 'faq';
  node.innerHTML = `
    <div class="lk-card" data-id="one">
      <div class="lk-card__header">One</div>
      <div class="lk-card__body">Body one</div>
    </div>
    <div class="lk-card" data-id="two">
      <div class="lk-card__header">Two</div>
      <div class="lk-card__body">Body two</div>
    </div>
  `;
  document.body.appendChild(node);
  return node;
}

describe('lkAccordion', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('opens a panel via header click and enforces exclusivity when multiple is false', () => {
    const changes = [];
    const node = makeAccordion();
    const acc = lkAccordion(node, {
      multiple: false,
      onChange: (openIds) => changes.push(openIds.slice()),
    });

    expect(acc.value).toEqual([]);

    const headers = node.querySelectorAll('.lk-card__header');
    headers[0].click();
    expect(acc.value).toEqual(['one']);

    headers[1].click();
    expect(acc.value).toEqual(['two']);
    expect(changes.length).toBeGreaterThan(0);

    acc.destroy();
  });

  it('supports building items from opts.items and open()/close()/get() API', () => {
    const node = document.createElement('div');
    document.body.appendChild(node);
    const acc = lkAccordion(node, {
      items: [
        { id: 'a', title: 'A', content: 'Content A' },
        { id: 'b', title: 'B', content: 'Content B' },
      ],
    });

    expect(acc.items.length).toBe(2);
    acc.open('a');
    expect(acc.value).toEqual(['a']);
    expect(acc.get('a')).not.toBeNull();

    acc.close('a');
    expect(acc.value).toEqual([]);

    acc.destroy();
  });

  it('destroy() does not throw and cleans up accordion markup', () => {
    const node = makeAccordion();
    const acc = lkAccordion(node);
    expect(() => acc.destroy()).not.toThrow();
    expect(node.classList.contains('lk-accordion')).toBe(false);
  });
});
