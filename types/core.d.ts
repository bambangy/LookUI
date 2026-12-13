// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Bambang Yudhotomo — LookUI
// Type declarations for core/index.js, behaviors/index.js, helpers/state.js,
// helpers/registry.js, helpers/i18n.js and helpers/dataSource.js.

// --- Core DOM helpers + minimal event bus (src/js/core/index.js) -----------

export function qs<T extends Element = Element>(selector: string, context?: Element | Document): T | null;
export function qsa<T extends Element = Element>(selector: string, context?: Element | Document): T[];
export function createElement<T extends Element = Element>(tag: string, attrs?: Record<string, string | number | boolean | null | undefined>, text?: string): T;
export function on(event: string, handler: (data?: any) => void): void;
export function off(event: string, handler: (data?: any) => void): void;
export function emit(event: string, data?: any): void;

// --- Behaviors (src/js/behaviors/index.js) ----------------------------------

export interface Destroyable {
  destroy(): void;
}

export function lkToggleable(triggerEl: Element, targetEl: Element, activeClass?: string): Destroyable;
export function lkFocusTrap(containerEl: Element): Destroyable;

export interface LkSortableOptions {
  vertical?: boolean;
  horizontal?: boolean;
  grid?: boolean;
  handle?: string;
  filter?: string;
  group?: { name: string; pull?: boolean | 'clone'; put?: boolean | string[] };
  disabled?: boolean;
  text?: Record<string, string> | ((key: string, params?: Record<string, any>) => string);
  onStart?(ctx: { item: Element; component: LkSortable }): void;
  onEnd?(ctx: { item: Element; cancelled: boolean; source: 'drag' | 'key' | 'api'; component: LkSortable }): void;
  onChange?(order: string[], ctx: {
    source: 'drag' | 'key' | 'api';
    component: LkSortable;
    item: Element;
    from: number;
    to: number;
    fromContainer: Element;
    toContainer: Element;
  }): void;
  beforeStart?(ctx: { item: Element; component: LkSortable }): boolean | void;
}

export interface LkSortable extends Destroyable {
  readonly el: Element;
  disabled: boolean;
  text: Record<string, string>;
  getOrder(): string[];
  setOrder(ids: string[]): void;
  refresh(): LkSortable;
}

export function lkSortable(container: Element | string, opts?: LkSortableOptions): LkSortable;

// --- Look.state (src/js/helpers/state.js) -----------------------------------

export interface LkState<T extends Record<string, any> = Record<string, any>> {
  readonly data: T;
  get(): T;
  get<K extends keyof T>(key: K): T[K];
  set<K extends keyof T>(key: K, value: T[K]): LkState<T>;
  patch<K extends keyof T>(key: K, partial: Partial<T[K]> | ((current: T[K]) => T[K])): LkState<T>;
  subscribe<K extends keyof T>(key: K, handler: (next: T[K], prev: T[K]) => void): () => void;
  subscribe(handler: (key: keyof T, next: any, prev: any) => void): () => void;
  reset(key?: keyof T): LkState<T>;
  snapshot(): T;
  restore(snap: Partial<T>): LkState<T>;
  namespace(name: string): LkState;
  bindDataSource(key: keyof T, ds: LkDataSource): () => void;
  toJSON(): T;
}

export function createState<T extends Record<string, any> = Record<string, any>>(initial?: T): LkState<T>;
export const state: LkState;

// --- Auto-dispose registry (src/js/helpers/registry.js) ---------------------

export function autoDispose(on?: boolean): void;
export function disposeAll(): void;
export function disposeWithin(target: Element | Document): void;

// --- i18n (src/js/helpers/i18n.js) ------------------------------------------

export type LkI18nMessage = string | Record<string, string | ((params?: Record<string, any>) => string)> | ((params?: Record<string, any>) => string);

export interface LkI18nStatic {
  readonly locale: string;
  fallback: string;
  use(locale: string): LkI18nStatic;
  set(locale: string, messages: Record<string, LkI18nMessage>): LkI18nStatic;
  extend(messages: Record<string, LkI18nMessage>): LkI18nStatic;
  define(namespace: string, messages: Record<string, LkI18nMessage>): LkI18nStatic;
  t(key: string, params?: Record<string, any>, own?: Record<string, LkI18nMessage>): string;
  keys(namespace: string): string[];
}

export const lkI18n: LkI18nStatic;
export const i18n: LkI18nStatic;

// --- lkDataSource (src/js/helpers/dataSource.js) ----------------------------

export type LkFilterRule = Record<string, any>;
export type LkSortRule = { field: string; dir: 'asc' | 'desc' } | { field: string; dir: 'asc' | 'desc' }[];

export interface LkDataSourceTransport {
  read?: string | ((params: Record<string, any>, api: LkDataSource) => Promise<any> | any);
  create?: string | ((item: any, api: LkDataSource) => Promise<any> | any);
  update?: string | ((item: any, api: LkDataSource) => Promise<any> | any);
  remove?: string | ((item: any, api: LkDataSource) => Promise<any> | any);
}

export interface LkDataSourceOptions<T = any> {
  data?: T[];
  items?: T[];
  keyField?: string;
  pageSize?: number;
  page?: number;
  filter?: LkFilterRule;
  sort?: LkSortRule;
  transport?: LkDataSourceTransport;
  server?: { paging?: boolean; sort?: boolean; filter?: boolean };
  autoLoad?: boolean;
  beforeLoad?(params: Record<string, any>, ctx: { source: string; component: LkDataSource }): any;
  beforeAdd?(item: T, ctx: { source: string; component: LkDataSource }): any;
  beforeUpdate?(nextItem: T, ctx: { source: string; component: LkDataSource; target: T; changes: Partial<T>; current: T }): any;
  beforeRemove?(item: T, ctx: { source: string; component: LkDataSource; target: T }): any;
}

export interface LkDataSource<T = any> {
  value: T[];
  items: T[];
  readonly view: T[];
  filter: LkFilterRule;
  sort: LkSortRule;
  page: number;
  pageSize: number;
  readonly loading: boolean;
  readonly error: any;
  readonly total: number | null;
  readonly totalPages: number | null;
  readonly hasNext: boolean | null;
  readonly hasPrevious: boolean | null;
  readonly keyField: string;
  readonly server: { paging?: boolean; sort?: boolean; filter?: boolean };
  readonly canRead: boolean;

  on(event: string, handler: (...args: any[]) => void): () => void;
  off(event: string, handler: (...args: any[]) => void): void;
  once(event: string, handler: (...args: any[]) => void): () => void;
  emit(event: string, ...args: any[]): void;
  subscribe(handler: (snapshot: Record<string, any>) => void): () => void;
  refresh(source?: string): void;
  batch(fn: () => void): void;

  set(items: T[]): void;
  load(params?: Record<string, any>): Promise<T[]>;
  add(item: Partial<T>): Promise<T | null>;
  update(target: T | Record<string, any>, changes: Partial<T>): Promise<T | null>;
  remove(item: T | Record<string, any>): Promise<T | null>;
  move(item: T, toIndex: number): void;
  clear(): void;

  setFilter(filter: LkFilterRule): void;
  clearFilter(): void;
  setSort(sort: LkSortRule): void;
  clearSort(): void;
  setPage(page: number): void;
  setPageSize(size: number): void;
  setQuery(query: { filter?: LkFilterRule; sort?: LkSortRule; page?: number; pageSize?: number }): void;

  find(predicate: (item: T) => boolean): T | undefined;
  getById(id: any): T | undefined;
  toJSON(): T[];
}

export function lkDataSource<T = any>(opts?: LkDataSourceOptions<T>): LkDataSource<T>;
export function createDataSource<T = any>(opts?: LkDataSourceOptions<T>): LkDataSource<T>;

// --- lkPointer (src/js/composables/pointer.js) ------------------------------

export interface LkPointerOptions {
  target?: Element | string;
  attribute?: string;
  mode?: 'auto' | 'coarse' | 'fine';
  onChange?(kind: 'coarse' | 'fine', ctx: { source: 'auto' | 'api'; component: LkPointer }): void;
}

export interface LkPointer {
  readonly kind: 'coarse' | 'fine';
  readonly coarse: boolean;
  readonly touch: boolean;
  readonly mode: 'auto' | 'coarse' | 'fine';
  readonly el: Element;
  set(mode: 'auto' | 'coarse' | 'fine', source?: string): 'coarse' | 'fine';
  destroy(): void;
}

/** Detects touch ("coarse") vs. mouse/trackpad ("fine") pointer input; mirrors it onto the DOM. */
export function lkPointer(opts?: LkPointerOptions): LkPointer;
