# Agent instructions — LookUI

LookUI is a vanilla JS + CSS UI library (`@lookui/core`). No framework, no runtime dependencies.

**Before writing or editing any code here, read `CLAUDE.md` in full** — it is the single source of
truth for this repo: project layout, build commands, the frozen callback/guard/i18n conventions
(§0/§0b, do not deviate from them), naming rules, and the full index of implemented
components/composables. These instructions do not repeat it; they only add agent-specific notes.

For a fast map of the library's public surface and docs when you don't want to read `CLAUDE.md`
end to end, see `llms.txt` at the repo root.

## Non-negotiable conventions (violating these breaks the 1.0 API freeze)

- Element-bound component factories: `(el, opts = {}) => comp` built with `resolveEl` +
  `applyBase` (helpers/base.js); always return `{ el, id, hidden, enabled, destroy(), ... }` and
  make `destroy()` fully reverse the component's DOM/listener/timer footprint.
- Composables: options-first, build their own DOM, still need an explicit `destroy()`/`close()`.
- Value changes: `onChange(value, ctx)` with `ctx = { source, component, ... }`, fired for user
  action only — `comp.value = x` (programmatic) is always silent.
- Vetoable user actions go through `guard()`/`guardSync()` (helpers/guard.js) as a `beforeX` option
  (`beforeChange`, `beforeClose`, …), never a plain callback that happens to return `false`.
- All user-facing text goes through `Look.i18n` / `bindText()` (helpers/i18n.js) — never hard-code
  a label, placeholder, or button caption string in component source.
- New SCSS: `lk-` BEM classes, only `--lk-*` tokens, added to `main.scss` in alphabetical order.
- New JS file: re-export from its folder's `index.js` (`components/index.js` or
  `composables/index.js`) or it is not part of the public API.

## Workflow

- Build: `npm run build` (or `build:js` / `build:css` individually), `npm run dev` for local docs.
- `dist/` is gitignored and generated — never hand-edit it; edit `src/` and rebuild.
- Docs: one page per component/composable under `docs/`, each ending in a `LookDocs.render(...)`
  call (see `docs/api-docs.js` for the spec shape: `options`, `properties`, `methods`, `events`,
  `guards`, `texts`, `classes`, `tokens`). Add/update the matching docs page in the same change as
  any new or changed public option/method/event — `CLAUDE.md`'s release checklist tracks docs
  hygiene as a 1.0 gate.
- Tests: Vitest, currently only covering the foundational helpers (see `CLAUDE.md` → **Release
  milestones** for exactly what is and isn't covered yet). Don't assume a component has tests;
  check `src/js/**/*.test.js` before relying on one.
- This library is pre-1.0 (`0.x`): breaking changes are allowed between minors, but must be called
  out in `CHANGELOG.md` and go through `renamedOption()`/`deprecate()` (helpers/base.js) rather than
  a silent rename, so existing consumers get one console warning first.

## When generating code that *uses* LookUI (not editing the library itself)

- Read the target component's own `docs/<name>.html` — its rendered API reference is generated
  from the same spec a human reads, so it is authoritative over inferring an option/method name
  from a sibling component's pattern.
- Prefer the component's own options/callbacks and the `lk-*` utility classes (`docs/layout.html`)
  over bypassing them with custom JS/CSS.
- Always keep the returned handle and call `.destroy()` on teardown (route unmount/removal).
