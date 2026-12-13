// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Bambang Yudhotomo — LookUI
import { describe, it, expect, afterEach } from 'vitest';
import { lkPagination } from '../src/js/components/pagination.js';

describe('lkPagination', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('builds numbered pages, navigates via goTo()/page clicks, and fires onChange', () => {
    const changes = [];
    const node = document.createElement('ul');
    document.body.appendChild(node);
    const pager = lkPagination(node, {
      totalPages: 5,
      page: 1,
      onChange: (page, ctx) => changes.push({ page, source: ctx.source, prev: ctx.prev }),
    });

    expect(pager.page).toBe(1);

    const pageBtn = node.querySelector('[data-page="3"]');
    expect(pageBtn).not.toBeNull();
    pageBtn.click();

    expect(pager.page).toBe(3);
    expect(changes.length).toBe(1);
    expect(changes[0]).toEqual({ page: 3, source: 'click', prev: 1 });

    pager.page = 5;
    expect(pager.page).toBe(5);

    const nextBtn = node.querySelector('[data-nav="next"]');
    expect(nextBtn.disabled).toBe(true);

    pager.destroy();
  });

  it('supports totalPages: null (unknown total) with hasNext/hasPrevious driving Prev/Next only', () => {
    const node = document.createElement('ul');
    document.body.appendChild(node);
    const pager = lkPagination(node, {
      totalPages: null,
      page: 1,
      hasNext: true,
      hasPrevious: false,
    });

    expect(node.querySelectorAll('[data-page]').length).toBe(0);
    const prevBtn = node.querySelector('[data-nav="prev"]');
    const nextBtn = node.querySelector('[data-nav="next"]');
    expect(prevBtn.disabled).toBe(true);
    expect(nextBtn.disabled).toBe(false);

    pager.destroy();
  });

  it('destroy() does not throw and clears the generated markup', () => {
    const node = document.createElement('ul');
    document.body.appendChild(node);
    const pager = lkPagination(node, { totalPages: 3 });
    expect(() => pager.destroy()).not.toThrow();
    expect(node.innerHTML).toBe('');
    expect(node.classList.contains('lk-pagination')).toBe(false);
  });
});
