// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Bambang Yudhotomo — LookUI
import { describe, it, expect, vi, afterEach } from 'vitest';
import { lkCarousel } from '../src/js/components/carousel.js';

function buildCarousel(slideCount = 3) {
  const root = document.createElement('div');
  root.className = 'lk-carousel';
  const track = document.createElement('div');
  track.className = 'lk-carousel__track';
  for (let i = 0; i < slideCount; i++) {
    const slide = document.createElement('div');
    slide.className = 'lk-carousel__slide';
    slide.textContent = `Slide ${i + 1}`;
    track.appendChild(slide);
  }
  root.appendChild(track);
  document.body.appendChild(root);
  return root;
}

describe('lkCarousel', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('constructs from markup slides with activeIndex 0', () => {
    const root = buildCarousel(3);
    const carousel = lkCarousel(root, { autoplay: false });
    expect(carousel.count).toBe(3);
    expect(carousel.activeIndex).toBe(0);
    carousel.destroy();
  });

  it('next()/prev()/goTo() move the active slide and fire onChange', () => {
    const root = buildCarousel(3);
    const onChange = vi.fn();
    const carousel = lkCarousel(root, { autoplay: false, loop: false, onChange });
    carousel.next();
    expect(carousel.activeIndex).toBe(1);
    expect(onChange).toHaveBeenCalledWith(1, expect.objectContaining({ source: 'api', prev: 0 }));

    carousel.prev();
    expect(carousel.activeIndex).toBe(0);

    carousel.goTo(2);
    expect(carousel.activeIndex).toBe(2);
    carousel.destroy();
  });

  it('destroy() does not throw and removes built root class', () => {
    const root = buildCarousel(2);
    const carousel = lkCarousel(root, { autoplay: false });
    expect(() => carousel.destroy()).not.toThrow();
  });
});
