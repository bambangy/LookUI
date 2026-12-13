// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Bambang Yudhotomo — LookUI
//
// Bundle size budget (v0.7.0, CLAUDE.md "Release milestones" > Bundle size budget).
// Two things are checked:
//
//  1. The full, single-file bundles (dist/look.min.js / dist/look.min.css) stay under a stated
//     gzip ceiling — a real regression guard, not the old unmeasured "30KB" guess.
//  2. Importing one component from dist/esm/ (the preserveModules tree-shakeable build) and
//     bundling+minifying just that import stays small — proof that an app bundler which honors
//     this package's `"sideEffects": ["*.css"]` field (webpack 5, Vite/Rollup, esbuild, Parcel all
//     do, for npm dependencies, by default) does NOT pull in the whole library for one component.
//
// Run: node scripts/check-bundle-size.js  (after `npm run build`)

import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { rollup } from 'rollup';
import terser from '@rollup/plugin-terser';

const DIST = process.env.LOOK_DIST || 'dist';

// Measured ~158KB / ~40KB gzip at the time this budget was set (2026-12). Ceilings are rounded
// up from that, not the old unmeasured 30KB assumption — enforced so future growth is intentional.
const BUDGETS = {
  jsFull: 180 * 1024,
  cssFull: 48 * 1024,
  // One typical form component (lkButton pulls in only helpers/base + helpers/guard).
  jsTreeShaken: 10 * 1024,
};

let failed = false;

function gzipSizeOf(path) {
  return gzipSync(readFileSync(path)).length;
}

function checkFull() {
  const jsSize = gzipSizeOf(`${DIST}/look.min.js`);
  const cssSize = gzipSizeOf(`${DIST}/look.min.css`);
  report('dist/look.min.js', jsSize, BUDGETS.jsFull);
  report('dist/look.min.css', cssSize, BUDGETS.cssFull);
}

async function checkTreeShaking() {
  const probeEntry = `${DIST}/.bundle-size-probe.mjs`;
  writeFileSync(probeEntry, `import { lkButton } from './esm/index.js';\nexport { lkButton };\n`);
  try {
    const bundle = await rollup({
      input: probeEntry,
      // Mirrors how webpack/Vite/esbuild treat an npm dependency: only files this package's own
      // package.json lists in "sideEffects" (just *.css) are kept when their exports are unused.
      treeshake: { moduleSideEffects: (id) => id.endsWith('.css') },
    });
    const { output } = await bundle.generate({ format: 'es', plugins: [terser()] });
    const size = gzipSync(output[0].code).length;
    report('tree-shaken single import (lkButton)', size, BUDGETS.jsTreeShaken);
  } finally {
    rmSync(probeEntry, { force: true });
  }
}

function report(label, size, budget) {
  const kb = (n) => (n / 1024).toFixed(1);
  const ok = size <= budget;
  if (!ok) failed = true;
  console.log(`${ok ? 'OK  ' : 'FAIL'}  ${label}: ${kb(size)}KB gzip (budget ${kb(budget)}KB)`);
}

await checkTreeShaking();
checkFull();

if (failed) {
  console.error('\nBundle size budget exceeded.');
  process.exit(1);
}
