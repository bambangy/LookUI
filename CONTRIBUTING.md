# Contributing to LookUI

Thanks for considering a contribution. LookUI is a vanilla JS + CSS UI library with zero runtime
dependencies — contributions should keep it that way. This guide covers the house rules; for the
full architecture, naming conventions, and per-component behavior contract, read `CLAUDE.md` at the
repo root first. It is the single source of truth for how every component/composable is supposed to
behave and is kept up to date as the library grows.

## Getting set up

```bash
git clone https://github.com/bambangy/LookUI.git
cd LookUI
npm install
npm run build   # builds dist/look.js + dist/look.css (gitignored, required by docs/ pages)
```

Open any page under `docs/` directly in a browser (or via a static server) to see the library in
action — they load the library from `../dist/look.js` / `../dist/look.css`.

## Commands

```bash
npm run build         # full build: JS (Rollup) + CSS (Sass + PostCSS) + themes
npm run build:js      # JS only
npm run build:css     # CSS + ready-made themes only
npm run dev           # Rollup in watch mode
npm test              # Vitest, full suite
npm run test:watch    # Vitest, watch mode
npm run test:smoke    # sanity-checks the built dist/ artifacts load (import/require/script tag)
npm run lint          # ESLint + Stylelint, repo-wide
npm run lint:js       # ESLint only
npm run lint:css      # Stylelint only
```

CI (`.github/workflows/ci.yml`) runs `npm run lint`, `npm test`, `npm run build`, `npm run test:smoke`
and `npm pack --dry-run` on every push/PR to `main` — all must pass before a merge.

## Before you open a PR

1. **Read `CLAUDE.md`.** It documents the callback convention (§0), the i18n/guard convention (§0b),
   and the exact rules for adding a new component, composable, or SCSS file. Code that doesn't follow
   it will be asked to change in review.
2. **Write a test.** Every component factory and composable has at least a smoke test under `test/`
   (construct → a core interaction → `destroy()` without throwing). A new factory needs the same; a
   behavior change to an existing one needs a test that would have caught the regression.
3. **Run `npm run lint` and `npm test` locally** before pushing — both are CI gates.
4. **Keep the public API consistent.** Element-bound components use `resolveEl` + `applyBase`
   (`el`/`id`/`hidden`/`enabled`/`destroy`); composables expose explicit `close`/`hide`/`destroy`
   lifecycle methods. User-facing text goes through `Look.i18n` (`lkI18n.define` + `bindText`), never
   hard-coded strings. User-driven actions that can be vetoed or overridden go through
   `guard`/`guardSync` (`helpers/guard.js`), not a one-off `onSave`-style return check.
5. **Update `docs/`.** A new component/composable needs a docs page (and a card in the relevant
   launcher page); a changed option/event needs its existing docs page updated to match.
6. **Don't bump the version or touch `CHANGELOG.md`** in a feature/fix PR unless asked — releases are
   cut separately.

## Project structure

See `CLAUDE.md`'s "Project structure" section for the full layout. In short:

- `src/js/components/` — element-bound component factories (`lkButton`, `lkDropdown`, …)
- `src/js/composables/` — option-driven composables that may build their own DOM (`lkDialog`,
  `lkTable`, …)
- `src/js/helpers/` — shared internals (`resolveEl`/`applyBase`, `lkDataSource`, `lkI18n`, validation,
  guard, field wrapper)
- `src/scss/` — tokens, base, layout, components, utilities, and standalone ready-made themes
- `test/` — Vitest specs, one file per component/composable
- `docs/` — example/demo pages published to GitHub Pages (the only place features are documented;
  `README.md` is just a pointer to it)
- `types/` — hand-authored `.d.ts` declarations for the public API

## Adding a new component or composable

Follow `CLAUDE.md`'s "Rules for adding code" section exactly — it has a numbered checklist for a new
SCSS component, a new element-bound JS component, a new composable, and a new data behavior. The
short version for JS:

1. Add the file under `src/js/components/` or `src/js/composables/`.
2. Accept `(el, opts = {})` (component) or an options-first signature (composable).
3. Use `resolveEl`/`applyBase` (component) or expose explicit lifecycle methods (composable).
4. Make `destroy()` fully clean up listeners/timers/DOM it created.
5. Re-export it from the relevant `index.js`.
6. Add a docs page under `docs/` (plus a card in the launcher page).
7. Add a Vitest smoke test under `test/`.
8. Add a `.d.ts` declaration under `types/` (see `types/core.d.ts` for the house style: plain
   `export function`/`export interface`, no `declare module`/namespace wrapper, options typed per the
   callback/guard conventions in `CLAUDE.md` §0/§0b).

## Reporting bugs / requesting features

Open an issue at https://github.com/bambangy/LookUI/issues. For a bug, include a minimal
reproduction (a docs page snippet or a small standalone HTML file is ideal) and the component/
composable name. For a feature request, check `Feature.md`'s roadmap first — it may already be
planned for a specific milestone (see `CLAUDE.md`'s "Release milestones" section for the path to
`v1.0.0`).

## License

By contributing, you agree your contribution is licensed under the MIT License (see `LICENSE`).
