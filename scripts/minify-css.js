// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Bambang Yudhotomo — LookUI
// Builds dist/look.min.css from dist/look.css.
// cssnano keeps /*! */ comments, so the banner survives.

import { readFileSync, writeFileSync } from 'node:fs';
import postcss from 'postcss';
import cssnano from 'cssnano';
import cssnanoDefaultPreset from 'cssnano/presets/default';

const css = readFileSync('dist/look.css', 'utf8');
const result = await postcss([cssnano({ preset: cssnanoDefaultPreset })])
  .process(css, { from: 'dist/look.css', to: 'dist/look.min.css' });

writeFileSync('dist/look.min.css', result.css);
