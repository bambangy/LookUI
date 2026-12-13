// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Bambang Yudhotomo — LookUI
// lkPointer — touch vs desktop (coarse vs fine pointer) detection

const MODES = ['auto', 'coarse', 'fine'];

/**
 * Detects touch ("coarse") vs mouse/trackpad ("fine") pointer input and mirrors it onto the DOM as
 * `data-lk-pointer="coarse|fine"` (default on `<html>`) plus `.lk-touch` / `.lk-no-touch` classes, so
 * every LookUI component — and any `[data-lk-pointer="coarse"]` or `@media (pointer: coarse)` CSS —
 * can react automatically, with no class needed on individual elements. Live-tracks hybrid devices
 * (e.g. a touchscreen laptop switching between a pen/finger and a mouse) via `(pointer: coarse)` +
 * `(any-pointer: coarse)`. Plain CSS already does this with zero JS (a phone's browser matches
 * `(pointer: coarse)` on its own); call this only when JS needs to branch on it too, or to force a
 * mode regardless of the actual input device (e.g. always render "mobile platform view").
 *
 * @param {Object} [opts]
 * @param {Element|string} [opts.target=document.documentElement]
 * @param {string} [opts.attribute='data-lk-pointer']
 * @param {'auto'|'coarse'|'fine'} [opts.mode='auto'] — 'auto' detects and live-tracks; 'coarse' / 'fine' forces it
 * @param {Function} [opts.onChange] — (kind, { source: 'auto'|'api', component }); kind = 'coarse' | 'fine'
 * @returns {{ kind: string, coarse: boolean, touch: boolean, mode: string, el: Element, set: Function, destroy: Function }}
 */
export function lkPointer(opts = {}) {
  const options = { attribute: 'data-lk-pointer', mode: 'auto', ...opts };
  const target = typeof options.target === 'string' ? document.querySelector(options.target) : options.target || document.documentElement;
  if (!target) throw new Error('Look.lkPointer: target not found');

  const coarseMq = typeof matchMedia === 'function' ? matchMedia('(pointer: coarse), (any-pointer: coarse)') : null;
  const comp = {};
  const prev = {
    attr: target.getAttribute(options.attribute),
    touch: target.classList.contains('lk-touch'),
    noTouch: target.classList.contains('lk-no-touch'),
  };
  let destroyed = false;
  let mode = MODES.includes(options.mode) ? options.mode : 'auto';
  let kind = null;

  const detect = () => (coarseMq ? (coarseMq.matches ? 'coarse' : 'fine') : 'fine');

  function apply(source) {
    const next = mode === 'auto' ? detect() : mode;
    if (next === kind) return;
    kind = next;
    target.setAttribute(options.attribute, kind);
    target.classList.toggle('lk-touch', kind === 'coarse');
    target.classList.toggle('lk-no-touch', kind === 'fine');
    target.dispatchEvent(new CustomEvent('lk:pointer-change', { bubbles: true, detail: { kind, source, component: comp } }));
    if (typeof options.onChange === 'function') options.onChange(kind, { source, component: comp });
  }

  apply('auto');

  const onMq = () => { if (!destroyed && mode === 'auto') apply('auto'); };
  if (coarseMq) {
    if (coarseMq.addEventListener) coarseMq.addEventListener('change', onMq);
    else if (coarseMq.addListener) coarseMq.addListener(onMq);
  }

  Object.defineProperties(comp, {
    kind: { get: () => kind, enumerable: true },
    coarse: { get: () => kind === 'coarse', enumerable: true },
    touch: { get: () => kind === 'coarse', enumerable: true },
    mode: { get: () => mode, enumerable: true },
    el: { value: target, enumerable: true },
  });

  /** Force 'coarse' / 'fine', or 'auto' to re-detect and resume live tracking. @returns {string} the resulting kind */
  comp.set = (next, source = 'api') => {
    if (destroyed || !MODES.includes(next)) return kind;
    mode = next;
    kind = null; // force re-apply even if the resolved kind is unchanged
    apply(source);
    return kind;
  };

  comp.destroy = () => {
    if (destroyed) return;
    destroyed = true;
    if (coarseMq) {
      if (coarseMq.removeEventListener) coarseMq.removeEventListener('change', onMq);
      else if (coarseMq.removeListener) coarseMq.removeListener(onMq);
    }
    if (prev.attr == null) target.removeAttribute(options.attribute); else target.setAttribute(options.attribute, prev.attr);
    target.classList.toggle('lk-touch', prev.touch);
    target.classList.toggle('lk-no-touch', prev.noTouch);
  };

  return comp;
}
