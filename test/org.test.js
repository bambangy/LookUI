// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Bambang Yudhotomo — LookUI
import { describe, it, expect, vi, afterEach } from 'vitest';
import { lkOrg } from '../src/js/composables/org.js';

describe('lkOrg', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('constructs with a tiny nested items tree and exposes the linked head/tail shape', () => {
    const host = document.createElement('div');
    document.body.appendChild(host);
    const org = lkOrg(host, {
      items: [
        { id: 'ceo', title: 'Jane Doe', subtitle: 'CEO', children: [
          { id: 'eng', title: 'Sam Lee', subtitle: 'VP Eng' },
        ] },
      ],
    });

    const ceo = org.get('ceo');
    expect(ceo).toBeTruthy();
    expect(ceo.id).toBe('ceo');
    expect(ceo.parent).toBeNull();
    expect(ceo.head).toBeTruthy();
    expect(ceo.head.id).toBe('eng');
    expect(ceo.head.data.title).toBe('Sam Lee');
    expect(ceo.tail).toBe(ceo.head);
    expect(ceo.childCount).toBe(1);

    const eng = org.get('eng');
    expect(eng.parent).toBe(ceo);
    expect(eng.head).toBeNull();

    expect(() => org.destroy()).not.toThrow();
  });

  it('supports a flat array + parentField', () => {
    const host = document.createElement('div');
    document.body.appendChild(host);
    const org = lkOrg(host, {
      dataSource: {
        data: [
          { id: 'ceo', title: 'Jane Doe' },
          { id: 'eng', title: 'Sam Lee', parentId: 'ceo' },
        ],
      },
      parentField: 'parentId',
    });

    const ceo = org.get('ceo');
    expect(ceo.childCount).toBe(1);
    expect(ceo.head.id).toBe('eng');

    org.destroy();
  });

  it('add() and remove() mutate the tree, firing onAdd/onRemove/onChange', async () => {
    const host = document.createElement('div');
    document.body.appendChild(host);
    const onAdd = vi.fn();
    const onRemove = vi.fn();
    const onChange = vi.fn();
    const org = lkOrg(host, {
      items: [{ id: 'ceo', title: 'Jane Doe' }],
      onAdd,
      onRemove,
      onChange,
    });

    const added = await org.add('ceo', { title: 'New Hire' });
    expect(added).toBeTruthy();
    expect(onAdd).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith(expect.anything(), expect.objectContaining({ action: 'add' }));

    const ceo = org.get('ceo');
    expect(ceo.childCount).toBe(1);

    const removed = await org.remove(added.id);
    expect(removed).toBe(true);
    expect(onRemove).toHaveBeenCalledTimes(1);
    expect(ceo.childCount).toBe(0);
    expect(org.get(added.id)).toBeNull();

    expect(() => org.destroy()).not.toThrow();
  });
});
