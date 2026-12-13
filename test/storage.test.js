// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Bambang Yudhotomo — LookUI
import { describe, it, expect, afterEach } from 'vitest';
import { lkStorage } from '../src/js/composables/storage.js';

describe('lkStorage', () => {
  afterEach(() => {
    try { localStorage.clear(); } catch { /* ignore */ }
    try { sessionStorage.clear(); } catch { /* ignore */ }
  });

  it('set/get round-trips a value through real localStorage', async () => {
    const store = lkStorage({ namespace: 'test-ns' });
    await store.set('greeting', { hello: 'world' });

    expect(localStorage.getItem('test-ns:greeting')).toBeTruthy();
    const value = await store.get('greeting');
    expect(value).toEqual({ hello: 'world' });
  });

  it('get() returns the fallback when the key is missing', async () => {
    const store = lkStorage({ namespace: 'test-ns' });
    const value = await store.get('missing', 'fallback-value');
    expect(value).toBe('fallback-value');
  });

  it('has()/remove() reflect presence correctly', async () => {
    const store = lkStorage({ namespace: 'test-ns' });
    await store.set('k', 1);
    expect(store.has('k')).toBe(true);
    store.remove('k');
    expect(store.has('k')).toBe(false);
  });

  it('keys() lists only keys within the namespace', async () => {
    const store = lkStorage({ namespace: 'ns-a' });
    const other = lkStorage({ namespace: 'ns-b' });
    await store.set('one', 1);
    await store.set('two', 2);
    await other.set('three', 3);

    expect(store.keys().sort()).toEqual(['one', 'two']);
  });

  it('clear() removes only the keys in its own namespace', async () => {
    const store = lkStorage({ namespace: 'ns-a' });
    const other = lkStorage({ namespace: 'ns-b' });
    await store.set('one', 1);
    await other.set('two', 2);

    store.clear();

    expect(store.has('one')).toBe(false);
    expect(other.has('two')).toBe(true);
  });

  it('useSession stores into sessionStorage instead of localStorage', async () => {
    const store = lkStorage({ namespace: 'sess-ns', useSession: true });
    await store.set('k', 'v');

    expect(sessionStorage.getItem('sess-ns:k')).toBeTruthy();
    expect(localStorage.getItem('sess-ns:k')).toBeNull();
  });
});
