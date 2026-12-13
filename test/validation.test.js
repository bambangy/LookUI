// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Bambang Yudhotomo — LookUI
import { describe, it, expect, afterEach } from 'vitest';
import { lkValidation } from '../src/js/composables/validation.js';
import { lkTextbox } from '../src/js/components/form.js';

describe('lkValidation', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('constructs over validateable components, validate() reports hasError/valid/errors, then destroys without error', () => {
    const input1 = document.createElement('input');
    const input2 = document.createElement('input');
    document.body.appendChild(input1);
    document.body.appendChild(input2);

    const name = lkTextbox(input1, { rules: ['required'] });
    const email = lkTextbox(input2, { rules: ['required', 'email'], value: 'not-an-email' });

    const form = lkValidation(name, email);
    const result = form.validate();

    expect(result.hasError).toBe(true);
    expect(result.valid).toBe(false);
    expect(form.hasError).toBe(true);
    expect(result.errors.length).toBeGreaterThan(0);

    name.value = 'Jane';
    email.value = 'jane@example.com';
    const result2 = form.validate();
    expect(result2.hasError).toBe(false);
    expect(result2.valid).toBe(true);

    expect(() => {
      name.destroy();
      email.destroy();
    }).not.toThrow();
  });
});
