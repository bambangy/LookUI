// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Bambang Yudhotomo — LookUI
import { describe, it, expect, afterEach } from 'vitest';
import { lkTable } from '../src/js/composables/table.js';
import { lkDataSource } from '../src/js/helpers/dataSource.js';

const rows = () => [
  { id: 1, name: 'Charlie', age: 40 },
  { id: 2, name: 'Alice', age: 30 },
  { id: 3, name: 'Bob', age: 20 },
];

const columns = [
  { field: 'id', title: 'ID', type: 'number' },
  { field: 'name', title: 'Name' },
  { field: 'age', title: 'Age', type: 'number' },
];

function makeContainer() {
  const el = document.createElement('div');
  document.body.appendChild(el);
  return el;
}

function rowTexts(container, field) {
  const idx = columns.findIndex((c) => c.field === field);
  return Array.from(container.querySelectorAll('.lk-datagrid__row')).map((tr) => tr.cells[idx].textContent);
}

afterEach(() => {
  document.body.innerHTML = '';
});

describe('lkTable — core grid contract', () => {
  it('renders one row per record into .lk-datagrid, from a plain local data array', () => {
    const container = makeContainer();
    const grid = lkTable(container, { dataSource: { data: rows() }, columns });

    expect(container.classList.contains('lk-datagrid')).toBe(true);
    expect(container.querySelectorAll('.lk-datagrid__row')).toHaveLength(3);
    expect(container.querySelectorAll('thead th')).toHaveLength(3);
    expect(rowTexts(container, 'name')).toEqual(['Charlie', 'Alice', 'Bob']);

    grid.destroy();
  });

  it('also accepts an explicit lkDataSource instance', () => {
    const container = makeContainer();
    const ds = lkDataSource({ data: rows() });
    const grid = lkTable(container, { dataSource: ds, columns });

    expect(grid.dataSource).toBe(ds);
    expect(container.querySelectorAll('.lk-datagrid__row')).toHaveLength(3);

    grid.destroy();
  });

  it('sortable: clicking a sortable column header sorts the rows and updates aria-sort', () => {
    const container = makeContainer();
    const grid = lkTable(container, { dataSource: { data: rows() }, columns, sortable: true });

    const nameTh = Array.from(container.querySelectorAll('thead th')).find((th) => th.textContent.includes('Name'));
    expect(nameTh.classList.contains('lk-table__th--sortable')).toBe(true);

    nameTh.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    expect(rowTexts(container, 'name')).toEqual(['Alice', 'Bob', 'Charlie']);
    expect(nameTh.getAttribute('aria-sort')).toBe('ascending');
    expect(grid.dataSource.sort).toEqual({ field: 'name', dir: 'asc' });

    // Click again: descending
    nameTh.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    expect(rowTexts(container, 'name')).toEqual(['Charlie', 'Bob', 'Alice']);
    expect(nameTh.getAttribute('aria-sort')).toBe('descending');

    grid.destroy();
  });

  it('pageable: renders a pager and clicking next changes the visible rows', () => {
    const container = makeContainer();
    const grid = lkTable(container, {
      dataSource: { data: rows(), pageSize: 2 },
      columns,
      pageable: true,
    });

    expect(container.querySelectorAll('.lk-datagrid__pager .lk-pagination__item')).not.toHaveLength(0);
    expect(container.querySelectorAll('.lk-datagrid__row')).toHaveLength(2);
    expect(rowTexts(container, 'name')).toEqual(['Charlie', 'Alice']);

    const links = Array.from(container.querySelectorAll('.lk-pagination__link'));
    const nextLink = links.find((a) => /next/i.test(a.getAttribute('aria-label') || ''));
    expect(nextLink).toBeTruthy();
    nextLink.dispatchEvent(new MouseEvent('click', { bubbles: true }));

    expect(grid.dataSource.page).toBe(2);
    expect(container.querySelectorAll('.lk-datagrid__row')).toHaveLength(1);
    expect(rowTexts(container, 'name')).toEqual(['Bob']);

    grid.destroy();
  });

  it('selectable: clicking a row selects it and reports selectedRows/selectedKeys', () => {
    const container = makeContainer();
    const grid = lkTable(container, { dataSource: { data: rows() }, columns, selectable: 'single' });

    const firstRow = container.querySelector('.lk-datagrid__row');
    firstRow.dispatchEvent(new MouseEvent('click', { bubbles: true }));

    expect(grid.selectedKeys).toEqual([1]);
    expect(grid.selectedRows).toHaveLength(1);
    expect(firstRow.classList.contains('lk-datagrid__row--selected')).toBe(true);

    grid.destroy();
  });

  it('destroy() cleans up the grid markup and does not throw when called on every variant', () => {
    const container = makeContainer();
    const grid = lkTable(container, {
      dataSource: { data: rows(), pageSize: 2 },
      columns,
      sortable: true,
      pageable: true,
      selectable: 'multiple',
    });

    expect(() => grid.destroy()).not.toThrow();
    expect(container.classList.contains('lk-datagrid')).toBe(false);
    expect(container.querySelectorAll('.lk-datagrid__row')).toHaveLength(0);

    // Calling destroy() twice must also be a no-op, not an error
    expect(() => grid.destroy()).not.toThrow();
  });

  it('legacy mode: calling lkTable on an existing <table> without columns/dataSource only enhances click-to-sort', () => {
    const container = makeContainer();
    container.innerHTML = `
      <table>
        <thead><tr><th>Name</th></tr></thead>
        <tbody><tr><td>Alice</td></tr></tbody>
      </table>`;
    const table = container.querySelector('table');
    const enhanced = lkTable(table);

    expect(table.classList.contains('lk-table')).toBe(true);
    expect(() => enhanced.destroy()).not.toThrow();
  });
});
