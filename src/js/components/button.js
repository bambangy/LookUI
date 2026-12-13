// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Bambang Yudhotomo — LookUI

import { resolveEl, applyBase } from '../helpers/base.js';
import { guard } from '../helpers/guard.js';

/**
 * Enhance a button element with Look behavior.
 * @param {Element|string} el  — element or CSS selector
 * @param {Object}   [opts]
 * @param {Function} [opts.beforeClick] — (event, { source, component }) => false | Promise — veto the onClick callback (native listeners still fire; DOM event 'lk:before-click')
 * @param {Function} [opts.onClick] — (event, { component }) on click (not called while disabled)
 * @returns {{ el: Element, id: string, hidden: boolean, enabled: boolean, destroy: Function }}
 */
export function lkButton(el, opts = {}) {
  const node = resolveEl(el, 'lkButton');
  const addedClass = !node.classList.contains('lk-btn');
  node.classList.add('lk-btn');

  const comp = {};
  applyBase(comp, node);

  function onClick(event) {
    if (!comp.enabled) return;
    guard(node, opts, 'click', event, { source: 'user', component: comp }, () => {
      if (typeof opts.onClick === 'function') opts.onClick(event, { component: comp });
    });
  }
  if (typeof opts.onClick === 'function' || typeof opts.beforeClick === 'function') node.addEventListener('click', onClick);

  comp.destroy = function () {
    node.removeEventListener('click', onClick);
    if (addedClass) node.classList.remove('lk-btn');
  };

  return comp;
}
