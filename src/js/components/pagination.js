// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Bambang Yudhotomo — LookUI
// Pagination component factory

import { resolveEl, applyBase } from '../helpers/base.js';
import { createElement } from '../core/index.js';
import { lkIcon } from './icon.js';
import { guard } from '../helpers/guard.js';
import { lkI18n, bindText } from '../helpers/i18n.js';

lkI18n.define('pagination', {
  previous: 'Previous page',
  next: 'Next page',
  page: 'Page {page}',
  current: 'Page {page} of {total}',
});

const CHANGE_ANIM_MS = 280;
const POP_ANIM_MS = 220;

/**
 * Enhance a pagination container with page navigation.
 * @param {Element|string} el - .lk-pagination container (ul)
 * @param {Object} [opts]
 * @param {number|null} [opts.totalPages] - total number of pages; null/undefined for an unknown total
 *   (e.g. a server that reports hasNext/hasPrevious instead of a count) — renders Prev/Next only, no page numbers
 * @param {number} [opts.page] - current page (1-based, default 1)
 * @param {boolean} [opts.hasNext] - only used when totalPages is unknown: disables Next when false
 * @param {boolean} [opts.hasPrevious] - only used when totalPages is unknown: disables Prev when false
 * @param {number} [opts.maxVisible] - max page buttons visible (default 7)
 * @param {Object} [opts.text] - text overrides (pagination.previous|next|page|current)
 * @param {Function} [opts.beforeChange] - (page, { source, component, prev }) => false | page | Promise; veto or replace a user page change (DOM event 'lk:before-change')
 * @param {Function} [opts.onChange] - (page, { source, component, prev }); source 'click' or 'api' (page setter)
 * @returns {Object}
 */
export function lkPagination(el, opts = {}) {
  const node = resolveEl(el, 'lkPagination');
  node.classList.add('lk-pagination');

  function normalizeTotalPages(v) {
    return v == null ? null : Math.max(1, Math.floor(v));
  }

  let totalPages = normalizeTotalPages(opts.totalPages);
  let page = Math.max(1, Math.floor(opts.page ?? 1));
  if (totalPages != null) page = Math.min(totalPages, page);
  let hasNextFlag = typeof opts.hasNext === 'boolean' ? opts.hasNext : null;
  let hasPrevFlag = typeof opts.hasPrevious === 'boolean' ? opts.hasPrevious : null;
  const maxVis = Math.max(1, Math.floor(opts.maxVisible ?? 7));
  const onChange = opts.onChange;

  let changeTimer = null;
  let popTimer = null;
  const tx = bindText('pagination', opts.text, () => buildPages());

  function clearAnimTimers() {
    if (changeTimer) {
      clearTimeout(changeTimer);
      changeTimer = null;
    }
    if (popTimer) {
      clearTimeout(popTimer);
      popTimer = null;
    }
  }

  function buildPages() {
    node.innerHTML = '';
    let itemIndex = 0;

    function appendItem(li) {
      li.style.setProperty('--lk-page-i', String(itemIndex));
      itemIndex += 1;
      node.appendChild(li);
    }

    const prevDisabled = page <= 1;
    const nextDisabled = totalPages == null ? hasNextFlag === false : page >= totalPages;

    // Prev button
    const prevLi = createElement('li', { class: 'lk-pagination__item' });
    const prevBtn = createElement('button', {
      class: 'lk-pagination__link' + (prevDisabled ? ' lk-pagination__link--disabled' : ''),
      type: 'button',
      'aria-label': tx.t('previous'),
      'data-nav': 'prev',
    });
    if (prevDisabled) prevBtn.disabled = true;
    prevBtn.appendChild(lkIcon('chevron-left', { size: 'sm' }));
    prevLi.appendChild(prevBtn);
    appendItem(prevLi);

    if (totalPages == null) {
      // Unknown total (e.g. a server reporting hasNext/hasPrevious instead of a count):
      // show the current page only, no numbered slots.
      const li = createElement('li', { class: 'lk-pagination__item' });
      const span = createElement('span', { class: 'lk-pagination__link lk-pagination__link--active', 'aria-current': 'page' }, tx.t('page', { page }));
      li.appendChild(span);
      appendItem(li);
    } else {
      // Page slots (numbers and ellipses) never exceed maxVisible, so the
      // control keeps a constant width while paging.
      getSlots().forEach((slot) => {
        if (slot === null) appendEllipsis(appendItem);
        else appendPageBtn(slot, appendItem);
      });
    }

    // Next button
    const nextLi = createElement('li', { class: 'lk-pagination__item' });
    const nextBtn = createElement('button', {
      class: 'lk-pagination__link' + (nextDisabled ? ' lk-pagination__link--disabled' : ''),
      type: 'button',
      'aria-label': tx.t('next'),
      'data-nav': 'next',
    });
    if (nextDisabled) nextBtn.disabled = true;
    nextBtn.appendChild(lkIcon('chevron-right', { size: 'sm' }));
    nextLi.appendChild(nextBtn);
    appendItem(nextLi);
  }

  // Returns page numbers with `null` for an ellipsis, e.g. [1, null, 9, 10, 11, null, 20]
  function getSlots() {
    const range = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i);

    if (totalPages <= maxVis) return range(1, totalPages);

    // Too few slots for first/last + ellipses: plain sliding window
    if (maxVis < 5) {
      let start = Math.max(1, page - Math.floor((maxVis - 1) / 2));
      start = Math.min(start, totalPages - maxVis + 1);
      return range(start, start + maxVis - 1);
    }

    const inner = maxVis - 4; // pages between the two ellipses
    if (page <= maxVis - 3) {
      return [...range(1, maxVis - 2), null, totalPages];
    }
    if (page >= totalPages - (maxVis - 4)) {
      return [1, null, ...range(totalPages - maxVis + 3, totalPages)];
    }
    const start = page - Math.floor((inner - 1) / 2);
    return [1, null, ...range(start, start + inner - 1), null, totalPages];
  }

  function appendPageBtn(p, appendItem) {
    const li = createElement('li', { class: 'lk-pagination__item' });
    const btn = createElement('button', {
      class: 'lk-pagination__link' + (p === page ? ' lk-pagination__link--active' : ''),
      type: 'button',
      'data-page': String(p),
      'aria-label': p === page ? tx.t('current', { page: p, total: totalPages }) : tx.t('page', { page: p }),
      'aria-current': p === page ? 'page' : undefined,
    }, String(p));
    li.appendChild(btn);
    appendItem(li);
  }

  function appendEllipsis(appendItem) {
    const li = createElement('li', { class: 'lk-pagination__item' });
    const span = createElement('span', { class: 'lk-pagination__ellipsis', 'aria-hidden': 'true' }, '…');
    li.appendChild(span);
    appendItem(li);
  }

  function animateChange(direction) {
    clearAnimTimers();
    node.classList.remove('lk-pagination--changing', 'lk-pagination--next', 'lk-pagination--prev');
    // Force reflow so the same class can retrigger if users click quickly.
    // eslint-disable-next-line no-unused-expressions
    node.offsetHeight;

    node.classList.add('lk-pagination--changing');
    node.classList.add(direction === 'next' ? 'lk-pagination--next' : 'lk-pagination--prev');

    changeTimer = setTimeout(() => {
      node.classList.remove('lk-pagination--changing', 'lk-pagination--next', 'lk-pagination--prev');
      changeTimer = null;
    }, CHANGE_ANIM_MS);
  }

  function animateActivePage() {
    const active = node.querySelector('.lk-pagination__link--active');
    if (!active) return;

    if (popTimer) clearTimeout(popTimer);
    active.classList.remove('lk-pagination__link--pop');
    // eslint-disable-next-line no-unused-expressions
    active.offsetHeight;
    active.classList.add('lk-pagination__link--pop');

    popTimer = setTimeout(() => {
      active.classList.remove('lk-pagination__link--pop');
      popTimer = null;
    }, POP_ANIM_MS);
  }

  function clampPage(p) {
    const n = Math.max(1, Math.floor(Number(p) || 1));
    return totalPages == null ? n : Math.min(totalPages, n);
  }

  function goTo(p, source = 'api') {
    const next = clampPage(p);
    if (next === page) return;
    // Only user clicks are guarded; the page setter stays unguarded
    if (source === 'click') {
      guard(node, opts, 'change', next, { source, component: comp, prev: page }, (v) => apply(v, source));
    } else apply(next, source);
  }

  function apply(p, source) {
    const next = clampPage(p);
    if (next === page) return;

    const direction = next > page ? 'next' : 'prev';
    const prev = page;
    page = next;

    animateChange(direction);
    buildPages();
    animateActivePage();

    if (typeof onChange === 'function') onChange(page, { source, component: comp, prev });
  }

  function onClick(e) {
    const btn = e.target.closest('.lk-pagination__link');
    if (!btn || btn.classList.contains('lk-pagination__link--disabled')) return;

    const nav = btn.getAttribute('data-nav');
    if (nav === 'prev') { goTo(page - 1, 'click'); return; }
    if (nav === 'next') { goTo(page + 1, 'click'); return; }

    const p = parseInt(btn.dataset.page, 10);
    if (!Number.isNaN(p)) goTo(p, 'click');
  }

  node.addEventListener('click', onClick);
  buildPages();

  const comp = {};
  applyBase(comp, node);

  Object.defineProperties(comp, {
    text: { get() { return tx.get(); }, set(v) { tx.set(v); }, enumerable: true },
    page: {
      get() { return page; },
      set(v) { goTo(v); },
      enumerable: true,
    },
    totalPages: {
      get() { return totalPages; },
      set(v) {
        totalPages = normalizeTotalPages(v);
        if (totalPages != null) page = Math.min(page, totalPages);
        buildPages();
        animateActivePage();
      },
      enumerable: true,
    },
    hasNext: {
      get() { return hasNextFlag; },
      set(v) {
        hasNextFlag = typeof v === 'boolean' ? v : null;
        buildPages();
      },
      enumerable: true,
    },
    hasPrevious: {
      get() { return hasPrevFlag; },
      set(v) {
        hasPrevFlag = typeof v === 'boolean' ? v : null;
        buildPages();
      },
      enumerable: true,
    },
  });

  comp.destroy = function () {
    clearAnimTimers();
    tx.destroy();
    node.removeEventListener('click', onClick);
    node.classList.remove('lk-pagination', 'lk-pagination--changing', 'lk-pagination--next', 'lk-pagination--prev');
    // Remove the auto-generated items
    node.innerHTML = '';
  };

  return comp;
}
