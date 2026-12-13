// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Bambang Yudhotomo — LookUI
import { describe, it, expect, vi, afterEach } from 'vitest';
import { lkUpload } from '../src/js/components/upload.js';

function makeFileList(files) {
  const list = files.slice();
  list.item = (i) => list[i] ?? null;
  return list;
}

function selectFiles(input, files) {
  Object.defineProperty(input, 'files', { value: makeFileList(files), configurable: true });
  input.dispatchEvent(new Event('change', { bubbles: true }));
}

describe('lkUpload', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('accepts a valid file and rejects an oversized one, then removes the accepted file', () => {
    const input = document.createElement('input');
    input.type = 'file';
    document.body.appendChild(input);

    const onChange = vi.fn();
    const onReject = vi.fn();
    const comp = lkUpload(input, {
      mode: 'field',
      multiple: true,
      maxSize: '1KB',
      onChange,
      onReject,
    });

    const small = new File(['a'.repeat(10)], 'small.txt', { type: 'text/plain' });
    const big = new File(['b'.repeat(2000)], 'big.txt', { type: 'text/plain' });

    selectFiles(input, [small, big]);

    expect(comp.value.length).toBe(1);
    expect(comp.value[0].name).toBe('small.txt');
    expect(onChange).toHaveBeenCalledWith(
      [expect.objectContaining({ name: 'small.txt' })],
      expect.objectContaining({ source: 'select' }),
    );
    expect(onReject).toHaveBeenCalledWith(
      [expect.objectContaining({ reason: 'size' })],
      expect.objectContaining({ component: comp }),
    );

    comp.remove(0);
    expect(comp.value.length).toBe(0);
    expect(onChange).toHaveBeenCalledWith([], expect.objectContaining({ source: 'api' }));

    expect(() => comp.destroy()).not.toThrow();
  });

  it('box mode builds a drop target and toggles enabled state', () => {
    const input = document.createElement('input');
    input.type = 'file';
    document.body.appendChild(input);

    const comp = lkUpload(input, { mode: 'box' });

    expect(comp.rootEl.classList.contains('lk-upload--box')).toBe(true);
    expect(comp.enabled).toBe(true);
    comp.enabled = false;
    expect(comp.enabled).toBe(false);
    expect(input.disabled).toBe(true);

    expect(() => comp.destroy()).not.toThrow();
  });
});
