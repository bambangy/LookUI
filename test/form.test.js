// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Bambang Yudhotomo — LookUI
import { describe, it, expect, afterEach } from 'vitest';
import { lkForm } from '../src/js/composables/form.js';

function buildForm() {
  document.body.innerHTML = `
    <form id="f">
      <input name="email" value="a@b.com" />
      <input name="age" type="number" value="10" />
    </form>
  `;
  return document.getElementById('f');
}

describe('lkForm', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('constructs, reads values, tracks dirty/changes, submits, and destroys without error', async () => {
    const formEl = buildForm();
    const form = lkForm(formEl);

    const values = form.getValues();
    expect(values.email).toBe('a@b.com');
    expect(values.age).toBe(10);
    expect(form.dirty).toBe(false);

    const emailInput = formEl.querySelector('input[name="email"]');
    emailInput.value = 'c@d.com';
    emailInput.dispatchEvent(new Event('input', { bubbles: true }));

    expect(form.dirty).toBe(true);
    const changes = form.changes();
    expect(changes.email).toEqual({ from: 'a@b.com', to: 'c@d.com' });

    const result = await form.submit(async (vals) => ({ saved: vals.email }));
    expect(result.ok).toBe(true);
    expect(result.result).toEqual({ saved: 'c@d.com' });

    expect(() => form.destroy()).not.toThrow();
  });

  it('commit() resets the dirty baseline', () => {
    const formEl = buildForm();
    const form = lkForm(formEl);

    const ageInput = formEl.querySelector('input[name="age"]');
    ageInput.value = '99';
    ageInput.dispatchEvent(new Event('input', { bubbles: true }));
    expect(form.dirty).toBe(true);

    form.commit();
    expect(form.dirty).toBe(false);

    form.destroy();
  });
});
