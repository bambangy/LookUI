// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Bambang Yudhotomo — LookUI
import { describe, it, expect, vi, afterEach, beforeEach } from 'vitest';
import { lkEditor } from '../src/js/components/editor.js';

describe('lkEditor', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    document.body.innerHTML = '';
  });

  it('constructs with a toolbar, gets/sets value, and commits typed input through onChange', () => {
    const textarea = document.createElement('textarea');
    document.body.appendChild(textarea);

    const onChange = vi.fn();
    const comp = lkEditor(textarea, { value: '<p>Hello</p>', onChange });

    expect(comp.value).toContain('Hello');
    expect(comp.toolbar).toBeTruthy();
    expect(comp.toolbar.get('bold')).toBeTruthy();

    comp.setValue('<p>New content</p>');
    expect(comp.value).toContain('New content');
    expect(comp.getValue({ encode: true })).toEqual(expect.any(String));

    comp.surfaceEl.innerHTML = '<p>Typed</p>';
    comp.surfaceEl.dispatchEvent(new Event('input', { bubbles: true }));
    vi.advanceTimersByTime(400);

    expect(onChange).toHaveBeenCalledWith(expect.stringContaining('Typed'), expect.objectContaining({ source: 'input' }));

    expect(() => comp.destroy()).not.toThrow();
  });

  it('toggles source view and enabled/disabled without throwing', () => {
    const textarea = document.createElement('textarea');
    document.body.appendChild(textarea);
    const comp = lkEditor(textarea, { value: '<p>Hi</p>' });

    comp.toggleSource(true);
    expect(comp.isSource).toBe(true);
    comp.toggleSource(false);
    expect(comp.isSource).toBe(false);

    expect(comp.enabled).toBe(true);
    comp.enabled = false;
    expect(comp.enabled).toBe(false);

    expect(() => comp.destroy()).not.toThrow();
  });
});
