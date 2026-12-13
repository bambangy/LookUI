// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Bambang Yudhotomo — LookUI
import { describe, it, expect, vi, afterEach } from 'vitest';
import { lkSlider } from '../src/js/components/slider.js';

function buildSlider() {
  const root = document.createElement('div');
  root.className = 'lk-slider';
  const track = document.createElement('div');
  track.className = 'lk-slider__track';
  const fill = document.createElement('div');
  fill.className = 'lk-slider__fill';
  const thumb = document.createElement('div');
  thumb.className = 'lk-slider__thumb';
  track.appendChild(fill);
  track.appendChild(thumb);
  root.appendChild(track);
  document.body.appendChild(root);
  return root;
}

describe('lkSlider', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('constructs with default min/max/value', () => {
    const root = buildSlider();
    const slider = lkSlider(root, { min: 0, max: 10, value: 3 });
    expect(slider.value).toBe(3);
    expect(slider.min).toBe(0);
    expect(slider.max).toBe(10);
    slider.destroy();
  });

  it('setting value (API, silent) and key-press (onChange with ctx.source)', () => {
    const onChange = vi.fn();
    const root = buildSlider();
    const slider = lkSlider(root, { min: 0, max: 10, step: 1, value: 0, onChange });

    slider.value = 5;
    expect(slider.value).toBe(5);
    expect(onChange).not.toHaveBeenCalled();

    root.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, cancelable: true }));
    expect(slider.value).toBe(6);
    expect(onChange).toHaveBeenCalledWith(6, expect.objectContaining({ source: 'key', prev: 5 }));

    slider.destroy();
  });

  it('destroy() does not throw', () => {
    const root = buildSlider();
    const slider = lkSlider(root, {});
    expect(() => slider.destroy()).not.toThrow();
  });
});
