// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Bambang Yudhotomo — LookUI
// Type declarations for src/js/composables/* (public composable surface).
// Self-contained: no imports from other declaration files.

// --- lkDate (src/js/composables/date.js) ------------------------------------

export type LkDateValue = Date | string | number | null;

export interface LkDateOptions {
  target?: Element | string;
  value?: LkDateValue | [LkDateValue, LkDateValue];
  min?: LkDateValue;
  max?: LkDateValue;
  locale?: string | null;
  placement?: string;
  autoPlacement?: boolean;
  closeOnOutside?: boolean;
  closeOnEscape?: boolean;
  toggleOnTrigger?: boolean;
  zIndex?: number;
  open?: boolean;
  range?: boolean;
  time?: boolean;
  timeFormat?: 12 | 24 | '12' | '24';
  seconds?: boolean;
  minuteStep?: number;
  displayFormat?: string | null;
  isoFormat?: string | 'utc' | null;
  rangeSeparator?: string;
  input?: Element | string | { el: Element } | boolean | null;
  name?: string | string[] | null;
  holidays?: any;
  disabledDates?: any;
  disabledDays?: number[];
  disableHolidays?: boolean;
  allowDisabledInRange?: boolean;
  cancelText?: string | null;
  okText?: string | null;
  nowText?: string | null;
  text?: Record<string, string> | ((key: string, params?: Record<string, any>) => string) | null;
  beforeOpen?(ctx: { source: string; component: LkDate }): boolean | void | Promise<boolean | void>;
  beforeClose?(reason: string, ctx: { source: string; component: LkDate }): boolean | void | Promise<boolean | void>;
  beforeChange?(payload: any, ctx: { source: string; component: LkDate }): any;
  beforeConfirm?(payload: Date, ctx: { source: string; component: LkDate }): any;
  onOpen?(component: LkDate): void;
  onClose?(reason: string, component: LkDate): void;
  onChange?(value: Date | [Date | null, Date | null] | null, ctx: { source: string; component: LkDate; display: string; iso: string | [string | null, string | null] | null }): void;
  onConfirm?(value: Date | [Date, Date], ctx: { component: LkDate; display: string; iso: string | [string, string] }): void;
}

export interface LkDate {
  readonly el: Element;
  readonly panelEl: Element;
  readonly isOpen: boolean;
  value: Date | [Date | null, Date | null] | null;
  text: Record<string, string>;
  open(): LkDate;
  close(reason?: string): LkDate;
  toggle(): LkDate;
  setValue(value: LkDateValue | [LkDateValue, LkDateValue], source?: string, notify?: boolean): void;
  setMonth(value: LkDateValue): void;
  nextMonth(): void;
  prevMonth(): void;
  display(): string;
  iso(): string | [string | null, string | null] | null;
  format(pattern: string): string;
  isDisabled(date: LkDateValue): boolean;
  holiday(date: LkDateValue): string | false;
  setHolidays(list: any): LkDate;
  setDisabledDates(list: any): LkDate;
  destroy(): void;
}

/** Compact popup date picker (single, range, or date+time) attached to a trigger element. */
export function lkDate(targetOrOpts: Element | string | LkDateOptions, maybeOpts?: LkDateOptions): LkDate;

// --- lkDialog (src/js/composables/dialog.js) --------------------------------

export type LkDialogContent = string | Node | ((api: LkDialog) => string | Node | void);

export interface LkDialogChannel {
  send(name: string, payload?: any): void;
  on(name: string, handler: (payload?: any) => void): () => void;
  off(name: string, handler: (payload?: any) => void): void;
}

export interface LkDialogOptions {
  title?: string;
  content?: LkDialogContent;
  confirmText?: string | null;
  cancelText?: string | null;
  text?: Record<string, string> | ((key: string, params?: Record<string, any>) => string) | null;
  showCancel?: boolean;
  showClose?: boolean;
  closeOnEscape?: boolean;
  closeOnOverlay?: boolean;
  destroyOnClose?: boolean;
  className?: string;
  mount?: Element;
  open?: boolean;
  type?: 'success' | 'error' | 'warning' | 'info' | 'question' | null;
  animation?: 'sweet' | 'calm';
  icon?: boolean;
  confirmColor?: string;
  beforeClose?(reason: string, ctx: { source: string; component: LkDialog }): boolean | void | Promise<boolean | void>;
  beforeConfirm?(ctx: { source: string; component: LkDialog }): any;
  beforeCancel?(ctx: { source: string; component: LkDialog }): boolean | void | Promise<boolean | void>;
  onOpen?(component: LkDialog): void;
  onClose?(reason: string, component: LkDialog): void;
  onConfirm?(component: LkDialog): any;
  onCancel?(component: LkDialog): any;
  onDestroy?(component: LkDialog): void;
}

export interface LkDialogCloseResult {
  reason: string;
  confirmed: boolean;
  cancelled: boolean;
  value: any;
}

export interface LkDialog extends PromiseLike<LkDialogCloseResult> {
  readonly el: Element;
  readonly overlayEl: Element;
  readonly dialogEl: Element;
  readonly channel: LkDialogChannel;
  readonly isOpen: boolean;
  text: Record<string, string>;
  /** Chainable; `api` is also thenable — `await dialog.open()` resolves `{ reason, confirmed, cancelled, value }` on close. */
  open(): LkDialog & PromiseLike<LkDialogCloseResult>;
  close(reason?: string, source?: string, value?: any): LkDialog;
  setTitle(title: string): void;
  setContent(content: LkDialogContent): void;
  destroy(): void;
}

/** Programmatic modal dialog (SweetAlert2-style pop/slide motion); thenable on close. */
export function lkDialog(opts?: LkDialogOptions): LkDialog;
export namespace lkDialog {
  function success(title: string, content?: LkDialogContent, opts?: Partial<LkDialogOptions>): LkDialog;
  function error(title: string, content?: LkDialogContent, opts?: Partial<LkDialogOptions>): LkDialog;
  function warning(title: string, content?: LkDialogContent, opts?: Partial<LkDialogOptions>): LkDialog;
  function info(title: string, content?: LkDialogContent, opts?: Partial<LkDialogOptions>): LkDialog;
  function question(title: string, content?: LkDialogContent, opts?: Partial<LkDialogOptions>): LkDialog;
}

// --- lkDrawer (src/js/composables/drawer.js) --------------------------------

/** Side panel sliding from a screen edge (modal sibling of lkDialog): header/body/footer, optional resizable drag handle. */
export interface LkDrawerButtonSpec {
  text?: string;
  type?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'negative';
  onClick?: (event: MouseEvent, ctx: { component: LkDrawer; button: HTMLButtonElement }) => boolean | void | Promise<boolean | void>;
  closes?: boolean;
  disabled?: boolean;
}

export interface LkDrawerOptions {
  side?: 'left' | 'right' | 'top' | 'bottom' | 'start' | 'end';
  size?: 'sm' | 'md' | 'lg' | 'full' | number | string;
  modal?: boolean;
  closeOnEscape?: boolean;
  closeOnBackdrop?: boolean;
  closable?: boolean;
  title?: string;
  content?: string | Node | ((body: Element, ctx: { component: LkDrawer }) => any) | Record<string, any>;
  loadingText?: string | Node | ((...args: any[]) => string | Node);
  retryText?: string | ((...args: any[]) => string);
  errorText?: string | Node | ((...args: any[]) => string | Node);
  footer?: Node | ((footerEl: Element) => Node | string | void);
  buttons?: LkDrawerButtonSpec[];
  resizable?: boolean | { min?: number | string; max?: number | string };
  animation?: 'calm' | string;
  dense?: boolean;
  open?: boolean;
  destroyOnClose?: boolean;
  autoFocus?: boolean;
  opener?: Element | string;
  mount?: Element;
  className?: string;
  text?: Record<string, string> | ((key: string, params?: Record<string, any>) => string);
  beforeOpen?: (ctx: { source: string; component: LkDrawer }) => boolean | void | Promise<boolean | void>;
  beforeClose?: (reason: 'escape' | 'backdrop' | 'close' | 'button' | 'api', ctx: { source: string; component: LkDrawer }) => boolean | void | Promise<boolean | void>;
  beforeResize?: (sizePx: number, ctx: { source: 'drag' | 'key'; component: LkDrawer }) => boolean | number | void | Promise<boolean | number | void>;
  onOpen?: (component: LkDrawer) => void;
  onClose?: (reason: string, component: LkDrawer) => void;
  onResize?: (sizePx: number, ctx: { source: 'drag' | 'key'; component: LkDrawer }) => void;
  onLoad?: (body: any, ctx: { component: LkDrawer }) => void;
  onError?: (error: any, ctx: { component: LkDrawer }) => void;
  onDestroy?: (component: LkDrawer) => void;
}

export interface LkDrawer {
  el: Element;
  panelEl: Element;
  headerEl: Element;
  titleEl: Element;
  bodyEl: Element;
  footerEl: Element;
  handleEl: Element | null;
  readonly isOpen: boolean;
  readonly side: 'left' | 'right' | 'top' | 'bottom';
  size: number;
  text: Record<string, string> | ((key: string, params?: Record<string, any>) => string);
  open(): LkDrawer;
  close(reason?: string): LkDrawer;
  toggle(): LkDrawer;
  setTitle(title: string): LkDrawer;
  setContent(content: LkDrawerOptions['content']): LkDrawer;
  setFooter(footer: LkDrawerOptions['footer']): LkDrawer;
  destroy(): void;
}

/** Create a drawer; options include `open: true` (default) to show it immediately. */
export function lkDrawer(opts?: LkDrawerOptions): LkDrawer;

// --- lkFloating (src/js/composables/floating.js) ----------------------------

/** A persistent element pinned to a screen corner (FAB, chat launcher, scroll-to-top), mounted into `document.body` by default. */
export interface LkFloatingComponentSpec {
  component: (host: Element, options: Record<string, any>) => { destroy?: () => void } | void;
  options?: Record<string, any>;
  tag?: string;
}

export interface LkFloatingOptions {
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  offset?: number | string | { x?: number | string; y?: number | string };
  container?: Element | string;
  visible?: boolean;
  zIndex?: number;
  dense?: boolean;
  className?: string;
  html?: string;
  content?: string | Node | ((host: Element, ctx: Record<string, any>) => any);
  template?: string | Element;
  component?: LkFloatingComponentSpec;
  onShow?: (component: LkFloating) => void;
  onHide?: (reason: string, component: LkFloating) => void;
  beforeShow?: (ctx: { source: string; component: LkFloating }) => boolean | void | Promise<boolean | void>;
  beforeHide?: (reason: string | undefined, ctx: { source: string; component: LkFloating }) => boolean | void | Promise<boolean | void>;
}

export interface LkFloating {
  el: Element;
  readonly visible: boolean;
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  show(): LkFloating;
  hide(reason?: string): LkFloating;
  toggle(): LkFloating;
  setContent(spec?: { html?: string; content?: LkFloatingOptions['content']; template?: LkFloatingOptions['template']; component?: LkFloatingComponentSpec }): LkFloating;
  destroy(): void;
}

/** Create a floating corner element (position setter is silent/unguarded). */
export function lkFloating(opts?: LkFloatingOptions): LkFloating;

// --- lkForm (src/js/composables/form.js) ------------------------------------

/** Non-reactive form helper: a field registry on top of a `<form>`, reading values live rather than caching state. */
export interface LkFormSubmitResult {
  ok: boolean;
  reason?: 'cancelled' | 'invalid' | 'error' | 'busy' | 'destroyed';
  result?: any;
  errors?: any[];
  unmatched?: any[];
  message?: string;
  error?: any;
}

export interface LkFormOptions {
  fields?: Record<string, { el?: Node; value?: any; [key: string]: any }>;
  native?: boolean;
  novalidate?: boolean;
  warnOnLeave?: boolean;
  focusFirst?: boolean;
  scroll?: boolean;
  loading?: Element | string;
  loadingText?: string;
  onChange?: (values: Record<string, any>, ctx: { source: 'input' | 'change' | 'notify' | 'api'; name: string; component: any; form: LkForm }) => void;
  onSubmit?: (values: Record<string, any>, ctx: { source: string; component: LkForm; event?: Event }) => any | Promise<any>;
  onSubmitted?: (result: LkFormSubmitResult, ctx: { values: Record<string, any>; component: LkForm }) => void;
  onReset?: (ctx: { source: string; component: LkForm }) => void;
  beforeSubmit?: (values: Record<string, any>, ctx: { source: string; component: LkForm; event?: Event }) => boolean | Record<string, any> | void | Promise<boolean | Record<string, any> | void>;
  beforeReset?: (ctx: { source: string; component: LkForm }) => boolean | void | Promise<boolean | void>;
}

export interface LkForm {
  el: HTMLFormElement;
  register(name: string, component: { el?: Node; value?: any; [key: string]: any }): LkForm;
  unregister(name: string): LkForm;
  get(name: string): any;
  readonly names: string[];
  getValues(): Record<string, any>;
  setValues(values: Record<string, any>, opts?: { silent?: boolean }): LkForm;
  reset(opts?: { source?: string }): LkForm;
  commit(): LkForm;
  markPristine(): LkForm;
  clear(): LkForm;
  changes(): Record<string, { from: any; to: any }>;
  readonly dirty: boolean;
  readonly submitting: boolean;
  warnOnLeave: boolean;
  validate(opts?: Record<string, any>): { hasError: boolean; valid: boolean; errors: any[] };
  validateAsync(opts?: Record<string, any>): Promise<{ hasError: boolean; valid: boolean; errors: any[] }>;
  setErrors(map: Record<string, any>, opts?: Record<string, any>): any[];
  clearValidation(): LkForm;
  submit(handler?: (values: Record<string, any>, ctx: { source: string; component: LkForm; event?: Event }) => any, opts?: { source?: string; event?: Event; focusFirst?: boolean; scroll?: boolean }): Promise<LkFormSubmitResult>;
  notify(name: string): LkForm;
  serialize(): FormData;
  toJSON(): Record<string, any>;
  disable(): LkForm;
  enable(): LkForm;
  readonly: (on?: boolean) => LkForm;
  destroy(): void;
}

/** Enhance an existing `<form>` with a field registry, dirty tracking, validation and a guarded submit pipeline. */
export function lkForm(form: HTMLFormElement | string, opts?: LkFormOptions): LkForm;

// --- lkClipboard (src/js/composables/clipboard.js) --------------------------

/** Copy-to-clipboard trigger with optional "Copied" feedback (tip / toast / none). */
export interface LkClipboardOptions {
  text?: string | (() => string | Promise<string>);
  target?: Element | string | { value?: any; el?: Element };
  feedback?: 'tip' | 'toast' | 'none';
  toast?: boolean | Record<string, any>;
  feedbackDuration?: number;
  position?: 'top' | 'bottom';
  onCopy?: (text: string, ctx: { source: 'click' | 'api'; component: LkClipboard }) => void;
  onError?: (error: any, ctx: { source: string; component: LkClipboard }) => void;
  beforeCopy?: (text: string, ctx: { source: string; component: LkClipboard }) => boolean | string | void | Promise<boolean | string | void>;
  labels?: Record<string, string>;
}

export interface LkClipboard {
  el: Element;
  text: Record<string, string> | ((key: string, params?: Record<string, any>) => string);
  copy(text?: string): Promise<boolean>;
  destroy(): void;
}

/** Turn an element (usually a button) into a copy trigger. */
export function lkClipboard(el: Element | string, opts?: LkClipboardOptions): LkClipboard;
export namespace lkClipboard {
  /** Copy text without a trigger. */
  function copy(text: string): Promise<boolean>;
  /** Read the clipboard (permission aware); resolves `null` when unavailable or denied. */
  function read(): Promise<string | null>;
}

// --- lkHotkeys (src/js/composables/hotkeys.js) ------------------------------

/** Global/scoped keyboard shortcuts and key sequences on one keydown listener. */
export interface LkHotkeyBindingMeta {
  description?: string;
  scope?: Element | string;
  when?: (event: KeyboardEvent) => boolean;
  allowInInputs?: boolean;
  preventDefault?: boolean;
}

export interface LkHotkeyEntry extends LkHotkeyBindingMeta {
  keys: string;
  handler: (event: KeyboardEvent, ctx: { keys: string; component: LkHotkeys }) => void;
}

export interface LkHotkeysOptions {
  scope?: Element | Document;
  ignoreInputs?: boolean;
  allowInInputs?: boolean;
  preventDefault?: boolean;
  allowRepeat?: boolean;
  enabled?: boolean;
  capture?: boolean;
  mac?: boolean;
  beforeTrigger?: (ctx: { keys: string; event: KeyboardEvent; component: LkHotkeys }) => boolean | void | Promise<boolean | void>;
  text?: Record<string, string> | ((key: string, params?: Record<string, any>) => string);
}

export interface LkHotkeys {
  enabled: boolean;
  text: Record<string, string> | ((key: string, params?: Record<string, any>) => string);
  readonly mac: boolean;
  add(keys: string, handler: (event: KeyboardEvent, ctx: { keys: string; component: LkHotkeys }) => void, meta?: LkHotkeyBindingMeta): () => void;
  remove(keys: string, handler?: (event: KeyboardEvent, ctx: { keys: string; component: LkHotkeys }) => void): LkHotkeys;
  enable(): LkHotkeys;
  disable(): LkHotkeys;
  list(): Array<{ keys: string; label: string; description: string }>;
  format(keys: string): string;
  destroy(): void;
}

/** Register shortcuts/sequences; `map` is `{ 'mod+k': handler }` or an array of `{ keys, handler, ... }`. */
export function lkHotkeys(map?: Record<string, (event: KeyboardEvent, ctx: { keys: string; component: LkHotkeys }) => void> | LkHotkeyEntry[], opts?: LkHotkeysOptions): LkHotkeys;
export namespace lkHotkeys {
  /** Platform-aware pretty label of a shortcut (e.g. '⌘K' on macOS, 'Ctrl+K' elsewhere). */
  function format(keys: string, opts?: { mac?: boolean }): string;
}

// --- lkInnerLoading (src/js/composables/innerLoading.js) --------------------

export interface InnerLoadingOptions {
  content?: Node | string | (() => Node | string) | null;
  text?: string | boolean | (() => string);
  spinner?: boolean;
  spinnerSize?: string;
  backdrop?: boolean;
  lockPointer?: boolean;
  open?: boolean;
}

export interface InnerLoading {
  el: Element;
  show(): void;
  hide(): void;
  setContent(content: Node | string | (() => Node | string) | null): void;
  destroy(): void;
  readonly isVisible: boolean;
}

/** Create a loading overlay scoped inside a target element (used internally by lkTable's `loading` option). */
export function lkInnerLoading(target: Element | string, opts?: InnerLoadingOptions): InnerLoading;

// --- lkLoading (src/js/composables/loading.js) ------------------------------

export interface LoadingOptions {
  content?: Node | string | (() => Node | string) | null;
  text?: string | boolean | (() => string);
  spinner?: boolean;
  spinnerSize?: string;
  backdrop?: boolean;
  closeOnClick?: boolean;
  lockScroll?: boolean;
  zIndexBase?: number;
  open?: boolean;
  onShow?: (component: Loading) => void;
  onHide?: (reason: string, component: Loading) => void;
}

export interface Loading {
  el: Element;
  show(): void;
  hide(reason?: string): void;
  setContent(content: Node | string | (() => Node | string) | null): void;
  destroy(): void;
  readonly isVisible: boolean;
}

/** Create a fullscreen loading overlay. */
export function lkLoading(opts?: LoadingOptions): Loading;

// --- lkMenu (src/js/composables/menu.js) ------------------------------------

/** A menu item definition passed into `items` / `setItems`, or the separator shorthand `'-'`. */
export type MenuItemInput =
  | '-'
  | string
  | {
      id?: string | number;
      text?: string;
      icon?: string;
      shortcut?: string;
      type?: 'item' | 'separator' | 'header' | 'checkbox' | 'radio';
      checked?: boolean;
      group?: string | number;
      disabled?: boolean;
      hidden?: boolean;
      items?: MenuItemInput[];
      keepOpen?: boolean;
      onClick?: (event: Event | undefined, ctx: { item: MenuItem; source: string; component: Menu; checked?: boolean }) => void;
      [key: string]: any;
    };

/** A normalized, live menu item record (as returned by `get`/`items`). */
export interface MenuItem {
  id: string | number;
  type: 'item' | 'separator' | 'header' | 'checkbox' | 'radio';
  text: string;
  icon: string | null;
  shortcut: string;
  checked: boolean;
  group: string | number | null;
  disabled: boolean;
  hidden: boolean;
  keepOpen: boolean;
  onClick: ((event: Event | undefined, ctx: { item: MenuItem; source: string; component: Menu; checked?: boolean }) => void) | null;
  data: Record<string, any>;
  parent: MenuItem | null;
  items: MenuItem[];
  el: Element | null;
}

export interface MenuOptions {
  items?: MenuItemInput[];
  trigger?: 'click' | 'contextmenu' | 'hover' | 'manual';
  placement?: string;
  closeOnAction?: boolean;
  hoverDelay?: number;
  hoverOpenDelay?: number;
  closeDelay?: number;
  ariaLabel?: string;
  className?: string;
  maxHeight?: string | number;
  dense?: boolean;
  text?: Record<string, string> | ((key: string, params?: Record<string, any>) => string);
  beforeOpen?: (ctx: { source: string; component: Menu; anchor: Element | null; x?: number; y?: number }) => boolean | void | Promise<boolean | void>;
  beforeClose?: (reason: string, ctx: { source: string; component: Menu }) => boolean | void | Promise<boolean | void>;
  beforeAction?: (item: MenuItem, ctx: { source: string; component: Menu; event: Event | undefined; checked?: boolean }) => boolean | void | Promise<boolean | void>;
  onAction?: (item: MenuItem, ctx: { source: 'click' | 'key' | 'api'; component: Menu; event: Event | undefined; checked?: boolean }) => void;
  onOpen?: (component: Menu) => void;
  onClose?: (reason: 'escape' | 'outside' | 'action' | 'tab' | 'toggle' | 'hover' | 'api' | 'destroy', component: Menu) => void;
}

export interface Menu {
  readonly el: Element | null;
  readonly triggerEl: Element | null;
  readonly isOpen: boolean;
  readonly items: MenuItem[];
  text: Record<string, string> | ((key: string, params?: Record<string, any>) => string);
  open(x: number, y: number): void;
  open(anchor?: Element | string): void;
  close(): void;
  toggle(a?: number | Element | string, b?: number): void;
  setItems(items: MenuItemInput[]): void;
  get(id: string | number): MenuItem | null;
  setChecked(id: string | number, checked?: boolean): void;
  enable(id: string | number): void;
  disable(id: string | number): void;
  show(id: string | number): void;
  hide(id: string | number): void;
  activate(id: string | number): void;
  destroy(): void;
}

/** Create a dropdown or context menu anchored to a trigger, or a manual menu with no target. */
export function lkMenu(target: Element | string, opts?: MenuOptions): Menu;
export function lkMenu(opts?: MenuOptions): Menu;

// --- lkOrg (src/js/composables/org.js) ---------------------------------------

/** A loaded org-chart node: a real, mutable doubly-linked record (children via `head`/`next`). */
export interface OrgNode {
  id: string | number;
  parent: OrgNode | null;
  head: OrgNode | null;
  tail: OrgNode | null;
  prev: OrgNode | null;
  next: OrgNode | null;
  childCount: number;
  data: Record<string, any>;
  expanded: boolean;
  selected: boolean;
  el: Element | null;
  [key: string]: any;
}

/** Context passed to a custom `opts.editor(host, ctx)`. */
export interface OrgEditorContext {
  node: OrgNode | null;
  mode: 'add' | 'edit';
  value: Record<string, any>;
  setValue(patch: Record<string, any>): void;
  close(result?: Record<string, any> | null): void;
}

export interface OrgOptions {
  items?: Record<string, any> | Record<string, any>[];
  dataSource?: { items: any[]; load(): Promise<any>; on(event: string, fn: (...args: any[]) => void): () => void; [key: string]: any } | Record<string, any>;
  parentField?: string;
  childrenField?: string;
  idField?: string;
  titleField?: string;
  subtitleField?: string;
  imageField?: string;
  colorField?: string;
  render?: (node: OrgNode, ctx: { component: Org; expanded: boolean; selected: boolean }) => Node | string | false | null | undefined;
  readOnly?: boolean;
  dragDrop?: boolean;
  removeStrategy?: 'cascade' | 'promote';
  editor?: (host: Element, ctx: OrgEditorContext) => (() => void) | { destroy(): void } | void;
  expanded?: boolean | Array<string | number>;
  autoLoad?: boolean;
  dense?: boolean;
  ariaLabel?: string;
  text?: Record<string, string> | ((key: string, params?: Record<string, any>) => string);
  beforeAdd?: (data: Record<string, any>, ctx: { parentId: string | number | null; parent: OrgNode | null; source: string; component: Org }) => boolean | Record<string, any> | void | Promise<boolean | Record<string, any> | void>;
  beforeUpdate?: (changes: Record<string, any>, ctx: { node: OrgNode; prev: Record<string, any>; source: string; component: Org }) => boolean | Record<string, any> | void | Promise<boolean | Record<string, any> | void>;
  beforeRemove?: (node: OrgNode, ctx: { strategy: 'cascade' | 'promote'; source: string; component: Org }) => boolean | void | Promise<boolean | void>;
  beforeMove?: (moveInfo: { id: string | number; node: OrgNode; fromParentId: string | number | null; fromIndex: number; toParentId: string | number | null; toIndex: number }, ctx: { source: string; component: Org }) => boolean | void | Promise<boolean | void>;
  beforeToggle?: (nextExpanded: boolean, ctx: { node: OrgNode; source: string; component: Org }) => boolean | void | Promise<boolean | void>;
  onAdd?: (node: OrgNode, ctx: { parentId: string | number | null; source: string; component: Org }) => void;
  onUpdate?: (node: OrgNode, ctx: { prev: Record<string, any>; source: string; component: Org }) => void;
  onRemove?: (node: OrgNode, ctx: { strategy: 'cascade' | 'promote'; promoted: OrgNode[]; source: string; component: Org }) => void;
  onMove?: (node: OrgNode, ctx: { fromParentId: string | number | null; fromIndex: number; toParentId: string | number | null; toIndex: number; source: string; component: Org }) => void;
  onToggle?: (expanded: boolean, ctx: { node: OrgNode; source: string; component: Org }) => void;
  onSelect?: (node: OrgNode | null, ctx: { source: string; component: Org }) => void;
  onChange?: (items: Record<string, any>[], ctx: { action: 'add' | 'update' | 'remove' | 'move'; source: string; component: Org }) => void;
}

/** Returned API of lkOrg. Includes the applyBase accessors (`el`/`id`/`hidden`/`enabled`). */
export interface Org {
  el: Element;
  id: string;
  hidden: boolean;
  enabled: boolean;
  readonly items: Record<string, any>[];
  selected: OrgNode | null;
  text: Record<string, string> | ((key: string, params?: Record<string, any>) => string);
  readonly dataSource: { items: any[]; load(): Promise<any>; [key: string]: any } | null;
  get(id: string | number | OrgNode): OrgNode | null;
  getChildren(id?: string | number | OrgNode | null): OrgNode[];
  getPath(id: string | number | OrgNode): OrgNode[];
  toJSON(): Record<string, any>[];
  add(parentId: string | number | null, data: Record<string, any>, opts?: { index?: number }): Promise<OrgNode | null>;
  update(id: string | number | OrgNode, changes: Record<string, any>): Promise<OrgNode | null>;
  remove(id: string | number | OrgNode, opts?: { strategy?: 'cascade' | 'promote' }): Promise<boolean>;
  move(id: string | number | OrgNode, opts?: { parentId?: string | number | null; index?: number }): Promise<OrgNode | null>;
  expand(id: string | number | OrgNode): void;
  collapse(id: string | number | OrgNode): void;
  toggle(id: string | number | OrgNode): void;
  expandAll(): void;
  collapseAll(): void;
  select(id?: string | number | OrgNode | null): void;
  destroy(): void;
}

/** Build an organization chart (CEO → managers → reports) inside an empty container. */
export function lkOrg(target: Element | string, opts?: OrgOptions): Org;

// --- lkPingBadge (src/js/composables/pingBadge.js) --------------------------

export interface PingBadgeOptions {
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';
  colorClass?: string;
  pulse?: boolean;
  count?: number | null;
  open?: boolean;
}

export interface PingBadge {
  el: Element;
  show(): void;
  hide(): void;
  setCount(count: number | null): void;
  destroy(): void;
  readonly isVisible: boolean;
}

/** Attach an animated ping/notification-dot badge to a target element. */
export function lkPingBadge(target: Element | string, opts?: PingBadgeOptions): PingBadge;

// --- lkPopupProxy (src/js/composables/popupProxy.js) ------------------------

/** Anchored popup proxy: renders text/HTML/Node/template/selector content into a positioned floating panel. */
export interface LkPopupProxyOptions {
  content?: string | Node | (() => string | Node) | null;
  placement?: 'top' | 'bottom' | 'left' | 'right'
    | 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
    | 'left-top' | 'left-bottom' | 'right-top' | 'right-bottom';
  autoPlacement?: boolean;
  gap?: number;
  viewportMargin?: number;
  offsetX?: number;
  offsetY?: number;
  closeOnOutside?: boolean;
  closeOnEscape?: boolean;
  toggleOnTrigger?: boolean;
  allowHtml?: boolean;
  className?: string;
  zIndex?: number;
  mount?: Element;
  open?: boolean;
  onShow?: (component: LkPopupProxy, ctx: { anchor: Element; placement: string }) => void;
  onHide?: (reason: string, component: LkPopupProxy) => void;
  beforeShow?: (payload: { anchor: Element; placement: string }, ctx: { source: string; component: LkPopupProxy }) => boolean | void | { anchor?: Element } | Promise<boolean | void | { anchor?: Element }>;
  beforeHide?: (reason: string, ctx: { source: string; component: LkPopupProxy }) => boolean | void | string | Promise<boolean | void | string>;
}

export interface LkPopupProxy {
  el: Element;
  panelEl: Element;
  readonly isOpen: boolean;
  show(anchor?: Element, source?: string): void;
  hide(reason?: string, source?: string): void;
  toggle(anchor?: Element, source?: string): void;
  setContent(content: string | Node | (() => string | Node) | null): void;
  setPlacement(placement: string): void;
  updatePosition(anchor?: Element): void;
  destroy(): void;
}

/** Create an anchored popup proxy attached to a trigger element (text/HTML/Node/template/selector content). */
export function lkPopupProxy(target: Element | string, opts?: LkPopupProxyOptions): LkPopupProxy;

// --- lkShimmer (src/js/composables/shimmer.js) ------------------------------

/** Animated skeleton-loading shimmer overlay placed on top of a target element. */
export interface LkShimmerOptions {
  backdrop?: boolean;
  radius?: string;
  lockPointer?: boolean;
  open?: boolean;
}

export interface LkShimmer {
  el: Element;
  readonly isVisible: boolean;
  show(): void;
  hide(): void;
  destroy(): void;
}

/** Apply an animated shimmer loading overlay on top of a target element. */
export function lkShimmer(target: Element | string, opts?: LkShimmerOptions): LkShimmer;

// --- lkStepper (src/js/composables/stepper.js) ------------------------------

export interface LkStepperStep {
  id: string;
  index: number;
  title: string;
  description: string;
  optional: boolean;
  disabled: boolean;
  status: 'active' | 'done' | 'error' | 'pending';
  panel: Element;
  headEl: Element;
  el: Element;
}

export interface LkStepperStepSpec {
  id?: string | number;
  title?: string;
  description?: string;
  icon?: string;
  optional?: boolean;
  disabled?: boolean;
  fields?: Array<{ validate?: (...args: any[]) => any; [key: string]: any }>;
  validate?: (step: LkStepperStep, ctx: { source: string; component: LkStepper }) => boolean | string | void | Promise<boolean | string | void>;
  render?: 'lazy' | 'eager' | 'always' | 'once';
  content?: string | Node | ((panel: Element, ctx: Record<string, any>) => any) | Record<string, any>;
  url?: string;
  html?: string;
  template?: string | Element;
  select?: string;
  fetchOptions?: Record<string, any>;
  transform?: (...args: any[]) => any;
  scripts?: boolean;
  panel?: Element;
  [key: string]: any;
}

export interface LkStepperOptions {
  steps?: LkStepperStepSpec[];
  current?: number | string;
  linear?: boolean;
  orientation?: 'horizontal' | 'vertical';
  variant?: 'default' | 'compact' | 'bar';
  buttons?: boolean;
  render?: 'lazy' | 'eager';
  loadingText?: string | Node | ((...args: any[]) => string | Node);
  retryText?: string | ((...args: any[]) => string);
  errorText?: string | Node | ((...args: any[]) => string | Node);
  animation?: 'slide' | 'none';
  dense?: boolean;
  text?: Record<string, string> | ((key: string, params?: Record<string, any>) => string);
  beforeChange?: (next: LkStepperStep, ctx: { prev: LkStepperStep | null; direction: 'forward' | 'backward'; source: string; component: LkStepper }) => boolean | void | string | number | LkStepperStep | Promise<boolean | void | string | number | LkStepperStep>;
  beforeComplete?: (ctx: { source: string; component: LkStepper }) => boolean | void | Promise<boolean | void>;
  onChange?: (step: LkStepperStep, ctx: { source: 'next' | 'prev' | 'click' | 'api'; component: LkStepper; prev: LkStepperStep | null }) => void;
  onComplete?: (ctx: { component: LkStepper; source: string }) => void;
  onError?: (error: any, ctx: { step: LkStepperStep; source: 'validate' | 'load'; component: LkStepper }) => void;
  onLoad?: (panel: Element, ctx: { step: LkStepperStep; component: LkStepper }) => void;
}

export interface LkStepper {
  el: Element;
  listEl: Element;
  panelsEl: Element;
  footerEl: Element | null;
  next(): Promise<boolean>;
  prev(): Promise<boolean>;
  goTo(ref: string | number | LkStepperStep, opts?: { validate?: boolean }): Promise<boolean>;
  complete(): Promise<boolean>;
  reset(): LkStepper;
  get(ref: string | number | LkStepperStep): LkStepperStep | null;
  readonly steps: LkStepperStep[];
  panel(ref: string | number | LkStepperStep): Element | null;
  setStatus(ref: string | number | LkStepperStep, status: 'done' | 'error' | 'pending'): LkStepper;
  enable(ref: string | number | LkStepperStep): LkStepper;
  disable(ref: string | number | LkStepperStep): LkStepper;
  add(spec: LkStepperStepSpec, index?: number): LkStepper;
  remove(ref: string | number | LkStepperStep): LkStepper;
  current: number;
  readonly currentStep: LkStepperStep | null;
  completed: string[];
  readonly isComplete: boolean;
  readonly busy: boolean;
  text: Record<string, string> | ((key: string, params?: Record<string, any>) => string);
  destroy(): void;
}

/** Build a multi-step wizard (step headers + panels + Back/Next/Finish) inside a container. */
export function lkStepper(target: Element | string, opts?: LkStepperOptions): LkStepper;

// --- lkStorage (src/js/composables/storage.js) ------------------------------

/** Encrypted (AES-GCM, optional) localStorage/sessionStorage helper namespaced per instance. */
export interface LkStorageOptions {
  namespace?: string;
  secret?: string;
  encrypted?: boolean;
  useSession?: boolean;
}

export interface LkStorage {
  set(key: string, value: any): Promise<any>;
  get(key: string, fallback?: any): Promise<any>;
  remove(key: string): void;
  has(key: string): boolean;
  clear(): void;
  keys(): string[];
}

/** Create a namespaced localStorage/sessionStorage helper, with optional AES-GCM encryption. */
export function lkStorage(opts?: LkStorageOptions): LkStorage;

// --- lkTable (src/js/composables/table.js) ----------------------------------

/** A single lkTable column definition. Deliberately loose rather than exhaustively modeling every editor/filter/validation permutation. */
export interface LkTableColumn {
  field?: string;
  title?: string;
  width?: number | string;
  minWidth?: number | string;
  maxWidth?: number | string;
  align?: 'left' | 'center' | 'right';
  type?: 'string' | 'number' | 'date' | 'boolean';
  sortable?: boolean;
  filterable?: boolean;
  menu?: boolean;
  hidden?: boolean;
  resizable?: boolean;
  reorderable?: boolean;
  frozen?: boolean;
  className?: string;
  headerClassName?: string;
  format?: (value: any, row: any) => string;
  template?: (row: any, value: any) => string | Node;
  headerTemplate?: string | Node | ((column: LkTableColumn) => string | Node);
  editable?: boolean | ((row: any | null, isNew: boolean) => boolean);
  values?: Array<{ value: any; label?: string } | any>;
  editor?:
    | ((host: HTMLElement, ctx: { value: any; row: any; column: LkTableColumn; dense: boolean; setValue: (v: any) => void })
        => Node | { destroy?: () => void; focus?: () => void } | (() => void) | void)
    | 'textbox' | 'textarea' | 'number' | 'dropdown' | 'checkbox' | 'switch' | 'rating' | 'date' | 'phone'
    | { type: string; options?: Record<string, any> | ((ctx: { value: any; row: any; column: LkTableColumn }) => Record<string, any>) }
    | { component: (el: HTMLElement, opts: any) => { value: any; destroy?: () => void; focus?: () => void }; options?: Record<string, any> | ((ctx: { value: any; row: any; column: LkTableColumn }) => Record<string, any>); tag?: string };
  validation?: {
    required?: boolean;
    min?: number;
    max?: number;
    minLength?: number;
    maxLength?: number;
    pattern?: string | RegExp;
    message?: string;
  };
  validate?: (value: any, row: any) => true | string | undefined | null;
  defaultValue?: any | (() => any);
  selectable?: boolean;
  command?: LkTableCommand | LkTableCommand[];
  filter?: { placeholder?: string; operator?: string };
  step?: number;
  [extra: string]: any;
}

export type LkTableCommandName = 'edit' | 'destroy';

export interface LkTableCustomCommand {
  name?: string;
  text?: string;
  icon?: string;
  color?: string;
  click?: (row: any, grid: LkTable, event: Event) => void;
}

export type LkTableCommand = LkTableCommandName | LkTableCustomCommand;

/** Toolbar entries: `'create'` (Add button), `'search'` (search box), a plain Node, or a custom button spec. */
export type LkTableToolbarItem =
  | 'create'
  | 'search'
  | Node
  | { name?: string; text?: string; icon?: string; color?: string; click?: (grid: LkTable, event: Event) => void };

/** Empty-state template rendered in place of plain text/HTML. */
export interface LkTableEmptyTemplate {
  icon?: string;
  title?: string | Node;
  description?: string | Node;
  action?: Node;
}

/** Forwarded to `Look.lkInnerLoading` when `loading` is an options object. */
export interface LkTableLoadingOptions {
  text?: string;
  content?: string | Node | ((grid: LkTable) => string | Node);
  spinner?: boolean | string;
  spinnerSize?: string;
  backdrop?: boolean;
  [extra: string]: any;
}

/** Per-column persisted state: widths in px (`null` = not set), `order` = position among data columns. */
export interface LkTableColumnState {
  field: string;
  width: number | null;
  order: number;
  visible: boolean;
}

/** Loose shape for `opts.dataSource`: an `lkDataSource` instance, or its options object / a plain array. */
export type LkTableDataSourceLike =
  | {
      items?: any[];
      view?: any[];
      load?(): Promise<any>;
      on?(event: string, handler: (...args: any[]) => void): () => void;
      [key: string]: any;
    }
  | Record<string, any>
  | any[];

export interface LkTableEventContext {
  source: string;
  grid: LkTable;
  component: LkTable;
}

export interface LkTableSortEntry {
  field: string;
  dir: 'asc' | 'desc';
}

export interface LkTableSortContext extends LkTableEventContext {
  sort: LkTableSortEntry[];
}

export interface LkTableFilterContext extends LkTableEventContext {
  filters: Record<string, { op?: string; value: any }>;
  search: string;
  filter?: ((row: any) => boolean) | Record<string, any> | null;
}

export interface LkTablePageContext extends LkTableEventContext {
  page: number;
  pageSize?: number;
}

export interface LkTableSelectContext extends LkTableEventContext {
  selectedRows: any[];
  selectedKeys: Array<string | number>;
  row?: any;
  index?: number;
}

export interface LkTableEditContext extends LkTableEventContext {
  row: any | null;
  values: any;
  isNew: boolean;
}

export interface LkTableCancelContext extends LkTableEventContext {
  row: any | null;
  isNew: boolean;
}

export interface LkTableSaveContext extends LkTableEventContext {
  row: any | null;
  values: any;
  changes: any;
  isNew: boolean;
}

export interface LkTableDeleteContext extends LkTableEventContext {
  row: any;
  key: string | number;
}

export interface LkTableColumnResizeContext extends LkTableEventContext {
  column: LkTableColumn;
  width: number;
}

export interface LkTableColumnReorderContext extends LkTableEventContext {
  column: LkTableColumn;
  from: number;
  to: number;
  columns?: LkTableColumn[];
}

export interface LkTableRowReorderContext extends LkTableEventContext {
  row: any;
  from: number;
  to: number;
  rows?: any[];
}

export interface LkTableRowClickContext extends LkTableEventContext {
  row: any;
  index: number;
  event: Event;
}

export interface LkTableErrorContext extends LkTableEventContext {
  error: any;
  action: 'create' | 'update' | 'delete';
}

export interface LkTableDataBoundContext extends LkTableEventContext {
  items: any[];
  reason?: string;
}

/** Options for the full data-grid build of `lkTable(target, { dataSource, columns, ... })`. */
export interface LkTableOptions {
  dataSource?: LkTableDataSourceLike;
  columns?: Array<LkTableColumn | string>;
  sortable?: boolean | { mode?: 'single' | 'multiple'; allowUnsort?: boolean };
  pageable?: boolean | { pageSizes?: number[]; info?: boolean; maxVisible?: number };
  filterable?: boolean | { mode?: 'menu' | 'row' };
  columnMenu?: boolean;
  editable?: boolean | 'inline' | 'popup' | { mode?: 'inline' | 'popup'; createAt?: 'top' | 'bottom'; title?: string | ((ctx: { row: any | null; isNew: boolean }) => string) };
  selectable?: boolean | 'single' | 'multiple';
  toolbar?: LkTableToolbarItem | LkTableToolbarItem[];
  resizable?: boolean | { minWidth?: number | string; maxWidth?: number | string; mode?: 'expand' | 'fit' };
  reorderable?: boolean;
  rowReorder?: boolean | { handle?: boolean; field?: string };
  persist?: string | { key: string; session?: boolean; namespace?: string };
  height?: number | string;
  striped?: boolean;
  hover?: boolean;
  bordered?: boolean;
  dense?: boolean;
  autoBind?: boolean;
  keyField?: string;
  noRecords?: string | Node | ((grid: LkTable) => string | Node) | LkTableEmptyTemplate;
  loading?: boolean | LkTableLoadingOptions | ((grid: LkTable) => Node | string);
  confirmDelete?: string | false;
  text?: Record<string, string> | ((key: string, params?: Record<string, any>) => string);
  rowClass?: (row: any) => string | void;

  onDataBound?: (ctx: LkTableDataBoundContext) => void;
  onChange?: (ctx: LkTableSelectContext) => void;
  onRowClick?: (ctx: LkTableRowClickContext) => void;
  onSort?: (ctx: LkTableSortContext) => void;
  onPage?: (ctx: LkTablePageContext) => void;
  onFilter?: (ctx: LkTableFilterContext) => void;
  onEdit?: (ctx: LkTableEditContext) => void;
  onSave?: (ctx: LkTableSaveContext) => boolean | void;
  onCancel?: (ctx: LkTableCancelContext) => void;
  onError?: (ctx: LkTableErrorContext) => void;
  onColumnResize?: (ctx: LkTableColumnResizeContext) => void;
  onColumnReorder?: (ctx: LkTableColumnReorderContext) => void;
  onRowReorder?: (ctx: LkTableRowReorderContext) => void;

  beforeSort?: (ctx: LkTableSortContext) => boolean | void | Promise<boolean | void>;
  beforeFilter?: (ctx: LkTableFilterContext) => boolean | void | Promise<boolean | void>;
  beforePage?: (ctx: LkTablePageContext) => boolean | void | Promise<boolean | void>;
  beforeSelect?: (ctx: LkTableSelectContext) => boolean | void | Promise<boolean | void>;
  beforeEdit?: (ctx: LkTableEditContext) => boolean | void | Promise<boolean | void>;
  beforeSave?: (ctx: LkTableSaveContext) => boolean | void | Promise<boolean | void>;
  beforeDelete?: (ctx: LkTableDeleteContext) => boolean | void | Promise<boolean | void>;
  beforeCancel?: (ctx: LkTableCancelContext) => boolean | void | Promise<boolean | void>;
  beforeColumnResize?: (ctx: LkTableColumnResizeContext) => boolean | void | Promise<boolean | void>;
  beforeColumnReorder?: (ctx: LkTableColumnReorderContext) => boolean | void | Promise<boolean | void>;
  beforeRowReorder?: (ctx: LkTableRowReorderContext) => boolean | void | Promise<boolean | void>;
}

/** The data grid instance returned by `lkTable(target, opts)` when building a full grid. */
export interface LkTable {
  readonly el: HTMLElement;
  id: string;
  hidden: boolean;
  enabled: boolean;
  readonly dataSource: Record<string, any>;
  readonly columns: LkTableColumn[];
  readonly selectedRows: any[];
  readonly selectedKeys: Array<string | number>;
  readonly filters: Record<string, { op?: string; value: any }>;
  readonly isEditing: boolean;
  readonly editingRow: any | null;
  readonly table: HTMLTableElement;
  text: Record<string, string> | ((key: string, params?: Record<string, any>) => string);
  readonly ready: Promise<void>;

  refresh(): LkTable;
  reload(): Promise<any[]>;
  loading(): boolean;
  loading(value: boolean): LkTable;
  select(keysOrRows: any | any[]): LkTable;
  clearSelection(): LkTable;
  showColumn(field: string): LkTable;
  hideColumn(field: string): LkTable;
  getColumnState(): LkTableColumnState[];
  setColumnState(state: LkTableColumnState[]): LkTable;
  resetColumns(): LkTable;
  setColumns(defs: Array<LkTableColumn | string>): LkTable;
  search(term: string): LkTable;
  filter(field: string, rule: { op?: string; value: any } | null): LkTable;
  clearFilters(): LkTable;
  sort(field: string, dir?: 'asc' | 'desc' | null): LkTable;
  editRow(keyOrRow: any): LkTable;
  removeRow(keyOrRow: any): LkTable;
  addRow(defaults?: Record<string, any>): LkTable;
  saveRow(): Promise<boolean>;
  cancelEdit(): LkTable;
  destroy(): void;
}

/** Options accepted by the legacy enhancer (calling `lkTable` on an existing `<table>` without `columns`/`dataSource`). */
export interface LkTableLegacyOptions {
  sortable?: boolean;
  onSort?: (ctx: { column: number; order: 'asc' | 'desc'; component: LkTableLegacy }) => void;
}

/** The plain click-to-sort enhancer returned for the legacy `<table>` mode. */
export interface LkTableLegacy {
  readonly el: HTMLElement;
  id: string;
  hidden: boolean;
  enabled: boolean;
  sortBy: number | null;
  readonly sortOrder: 'asc' | 'desc';
  destroy(): void;
}

/** Enhances an existing `<table>` without `columns`/`dataSource`: click-to-sort headers only (legacy mode). */
export function lkTable(target: Element | string, opts?: LkTableLegacyOptions): LkTableLegacy;
/** Builds a full data grid (sorting, paging, filtering, selection, editing, column resize/reorder, row reorder) inside an empty container. */
export function lkTable(target: Element | string, opts: LkTableOptions): LkTable;

// --- lkToast (src/js/composables/toast.js) ----------------------------------

export interface LkToastOptions {
  title?: string;
  message?: string;
  type?: 'positive' | 'negative' | 'warning' | 'info' | 'primary' | '';
  icon?: string | false | null;
  duration?: number;
  position?: 'top-left' | 'top-right' | 'top-center' | 'bottom-left' | 'bottom-right' | 'bottom-center';
  dismissible?: boolean;
  zIndex?: number;
  actionText?: string;
  onAction?: (toast: LkToast) => void;
  onClose?: (reason: string, toast: LkToast) => void;
  beforeClose?: (reason: string, ctx: { source: string; component: LkToast }) => boolean | void | string | Promise<boolean | void | string>;
  beforeAction?: (ctx: { source: string; component: LkToast }) => boolean | void | Promise<boolean | void>;
  text?: Record<string, string> | ((key: string, params?: Record<string, any>) => string);
}

export interface LkToast {
  el: Element;
  close(reason?: string, source?: string): void;
  update(next?: { title?: string; message?: string }): void;
  readonly isOpen: boolean;
  text: Record<string, string> | ((key: string, params?: Record<string, any>) => string);
}

/** Show a disposable toast notification (auto-dismiss, stacked per position/corner). */
export function lkToast(opts?: LkToastOptions): LkToast;

// --- lkTheme (src/js/composables/theme.js) ----------------------------------

export interface LkThemeOptions {
  attribute?: string;
  target?: Element | string;
  default?: string;
  storageKey?: string;
  persist?: boolean;
  modes?: string[];
  text?: Record<string, string> | ((key: string, params?: Record<string, any>) => string);
  onChange?(mode: string, ctx: { source: 'user' | 'system' | 'api'; resolved: 'light' | 'dark'; component: LkTheme }): void;
  beforeChange?(mode: string, ctx: { source: string; resolved: 'light' | 'dark'; component: LkTheme }): boolean | string | void | Promise<boolean | string | void>;
}

export interface LkTheme {
  mode: string;
  readonly resolved: 'light' | 'dark';
  readonly modes: string[];
  readonly el: Element;
  set(mode: string, source?: string): Promise<boolean>;
  toggle(source?: string): Promise<boolean>;
  cycle(source?: string): Promise<boolean>;
  destroy(): void;
}

/** Light / dark / system theming: resolves and applies the theme attribute + color-scheme, persists the mode. */
export function lkTheme(opts?: LkThemeOptions): LkTheme;
export namespace lkTheme {
  /** The tiny no-flash script to inline in `<head>` so the stored theme applies before first paint. */
  function inlineScript(opts?: { attribute?: string; storageKey?: string; default?: string }): string;
}

// --- lkToolbar (src/js/composables/toolbar.js) ------------------------------

export interface LkToolbarItem {
  id?: string | number;
  type?: 'button' | 'separator' | 'spacer' | 'text' | 'group' | 'menu' | 'dropdown' | 'textbox' | 'search' | 'switch' | 'checkbox' | 'chip' | 'date' | 'custom' | 'node';
  text?: string;
  icon?: string | Node;
  iconOnly?: boolean;
  color?: 'primary' | 'secondary' | 'positive' | 'negative' | 'warning' | 'info';
  toggle?: boolean;
  group?: string;
  active?: boolean;
  disabled?: boolean;
  hidden?: boolean;
  className?: string;
  tooltip?: string;
  title?: string;
  width?: number | string;
  placeholder?: string;
  value?: any;
  checked?: boolean;
  debounce?: number;
  ariaLabel?: string;
  placement?: string;
  format?(value: any): string;
  items?: LkToolbarItem[];
  options?: Record<string, any>;
  render?(host: Element, toolbar: LkToolbar): Node | { el?: Node; destroy?(): void; setDisabled?(off: boolean): void } | void;
  el?: Node;
  onClick?(event: Event, ctx: { item: LkToolbarItem; component: LkToolbar }): void;
  onChange?(value: any, ctx: { source: string; item: LkToolbarItem; component: LkToolbar; control: any; event: Event | null }): void;
  onInput?(value: any, ctx: Record<string, any>): void;
  onSearch?(value: any, ctx: Record<string, any>): void;
  beforeClick?(event: Event, ctx: Record<string, any>): boolean | void | Promise<boolean | void>;
  beforeChange?(value: any, ctx: Record<string, any>): boolean | any | void | Promise<boolean | any | void>;
  beforeSearch?(value: any, ctx: Record<string, any>): boolean | any | void | Promise<boolean | any | void>;
  [key: string]: any;
}

export interface LkToolbarOptions {
  items?: (LkToolbarItem | Node)[];
  mount?: Element | string;
  variant?: 'default' | 'primary' | 'dark' | 'flat';
  dense?: boolean;
  align?: 'start' | 'center' | 'end' | 'between';
  wrap?: boolean | 'wrap' | 'scroll' | false;
  ariaLabel?: string;
  className?: string;
  hidden?: boolean;
  disabled?: boolean;
  text?: Record<string, string> | ((key: string, params?: Record<string, any>) => string);
  onAction?(item: LkToolbarItem, ctx: { type: string; value: any; event: Event | null; detail: any; component: LkToolbar }): void;
  beforeAction?(item: LkToolbarItem, ctx: { type: string; value: any; event: Event | null; detail: any; source: string; component: LkToolbar }): boolean | void | Promise<boolean | void>;
}

export interface LkToolbarControl {
  el: Node;
  item: LkToolbarItem;
  [key: string]: any;
}

export interface LkToolbar {
  readonly el: Element;
  id: string;
  hidden: boolean;
  enabled: boolean;
  dense: boolean;
  variant: 'default' | 'primary' | 'dark' | 'flat';
  readonly items: (LkToolbarItem | Node)[];
  text: Record<string, string>;
  add(item: LkToolbarItem | Node, index?: number): LkToolbarControl | null;
  remove(id: string | number): boolean;
  get(id: string | number): LkToolbarControl | null;
  getEl(id: string | number): Node | null;
  getItem(id: string | number): LkToolbarItem | null;
  setActive(id: string | number, on?: boolean): LkToolbar;
  setDisabled(id: string | number, off?: boolean): LkToolbar;
  setHidden(id: string | number, hide?: boolean): LkToolbar;
  clear(): LkToolbar;
  setItems(items: (LkToolbarItem | Node)[]): LkToolbar;
  refresh(): void;
  focus(): void;
  destroy(): void;
}

/** Builds a toolbar from an `items` array (or lightly enhances an existing `.lk-toolbar` markup block). */
export function lkToolbar(opts?: LkToolbarOptions): LkToolbar;
export function lkToolbar(target: Element | string | null, opts?: LkToolbarOptions): LkToolbar;

// --- lkTree (src/js/composables/tree.js) ------------------------------------

export interface LkTreeNode {
  readonly id: any;
  readonly value: any;
  readonly text: string;
  readonly data: Record<string, any>;
  readonly parent: LkTreeNode | null;
  readonly level: number;
  readonly children: LkTreeNode[];
  readonly expanded: boolean;
  readonly selected: boolean;
  readonly checked: boolean | 'mixed';
  readonly disabled: boolean;
  readonly leaf: boolean;
  readonly loading: boolean;
  readonly error: any;
  [key: string]: any;
}

export interface LkTreeOptions {
  items?: any[];
  dataSource?: Record<string, any>;
  parentField?: string;
  childrenField?: string;
  textField?: string;
  valueField?: string;
  idField?: string;
  iconField?: string;
  disabledField?: string;
  leafField?: string;
  checkedField?: string;
  expandedField?: string;
  loadChildren?(node: LkTreeNode | null): any[] | Promise<any[]>;
  selectable?: false | 'single' | 'multiple' | true;
  checkboxes?: false | true | 'tri';
  checkChildren?: boolean;
  checkParents?: boolean;
  expanded?: any[] | boolean;
  expandAll?: boolean;
  expandDepth?: number;
  expandOnClick?: boolean;
  value?: any | any[];
  checked?: any[];
  template?(node: LkTreeNode, ctx: { component: LkTree; filter: string }): Node | string | void;
  filterFn?(node: LkTreeNode, text: string): boolean;
  icons?: { branch?: string; leaf?: string };
  lines?: boolean;
  dense?: boolean;
  height?: number | string;
  loading?: boolean | ((tree: LkTree) => Node | string);
  empty?: string | ((tree: LkTree) => Node | string) | { icon?: string; title?: string | Node; description?: string | Node; action?: Node };
  ariaLabel?: string;
  text?: Record<string, string> | ((key: string, params?: Record<string, any>) => string);
  beforeChange?(nextNodes: LkTreeNode[], ctx: { kind: 'select' | 'check'; source: string; node: LkTreeNode | null; checked: boolean; component: LkTree }): boolean | LkTreeNode[] | any[] | void | Promise<boolean | LkTreeNode[] | any[] | void>;
  beforeToggle?(nextOpen: boolean, ctx: { node: LkTreeNode; source: string; component: LkTree }): boolean | void | Promise<boolean | void>;
  beforeLoad?(ctx: { node: LkTreeNode | null; source: string; component: LkTree }): boolean | void | Promise<boolean | void>;
  onChange?(value: any, ctx: { source: 'select' | 'check' | 'api'; kind: 'select' | 'check'; component: LkTree; node: LkTreeNode | null; nodes: LkTreeNode[]; checked: boolean }): void;
  onToggle?(open: boolean, ctx: { node: LkTreeNode; source: string; component: LkTree }): void;
  onLoad?(children: LkTreeNode[], ctx: { node: LkTreeNode | null; component: LkTree }): void;
  onError?(error: any, ctx: { node: LkTreeNode | null; component: LkTree }): void;
  onAction?(node: LkTreeNode, ctx: { component: LkTree; event: Event }): void;
  autoLoad?: boolean;
}

export interface LkTree {
  readonly el: Element;
  id: string;
  hidden: boolean;
  enabled: boolean;
  value: any;
  checked: any[];
  readonly nodes: LkTreeNode[];
  text: Record<string, string>;
  readonly filterText: string;
  readonly dataSource: Record<string, any> | null;
  find(ref: any): LkTreeNode | null;
  getSelected(): LkTreeNode[];
  getChecked(opts?: { leavesOnly?: boolean }): LkTreeNode[];
  expand(ref: any): void;
  collapse(ref: any): void;
  toggle(ref: any): void;
  expandAll(): void;
  collapseAll(): void;
  reveal(ref: any, focus?: boolean): LkTreeNode;
  select(ref: any): void;
  deselect(ref: any): void;
  clearSelection(): void;
  check(ref: any): void;
  uncheck(ref: any): void;
  add(item: any, parentRef?: any, index?: number): LkTreeNode;
  update(ref: any, patch: Record<string, any>): LkTreeNode;
  remove(ref: any): void;
  setItems(items: any[]): void;
  filter(text: string): void;
  reload(ref?: any): Promise<any>;
  focus(): void;
  destroy(): void;
}

/** Builds a full tree view (toggle, optional checkboxes, status row) inside an empty container. */
export function lkTree(target: Element | string, opts?: LkTreeOptions): LkTree;

// --- lkValidation (src/js/composables/validation.js) ------------------------

export interface LkValidationOptions {
  focusFirst?: boolean;
  scroll?: boolean;
  loading?: Element | string;
  loadingText?: string;
  fields?: Record<string, any>;
  beforeSubmit?(ctx: { source: string; component: LkValidation }): boolean | void | Promise<boolean | void>;
}

export interface LkValidationError {
  component: any;
  message: string | null;
}

export interface LkValidationResult {
  hasError: boolean;
  valid: boolean;
  errors: LkValidationError[];
}

export interface LkValidationSubmitResult {
  ok: boolean;
  reason?: 'cancelled' | 'invalid' | 'error' | 'busy' | 'destroyed';
  result?: any;
  errors?: LkValidationError[];
  unmatched?: { key: string; message: string }[];
  message?: string;
  error?: any;
}

export interface LkValidation {
  readonly components: any[];
  readonly hasError: boolean;
  readonly errors: LkValidationError[];
  readonly submitting: boolean;
  validate(): LkValidationResult;
  validateAsync(): Promise<LkValidationResult>;
  clearValidation(): LkValidation;
  setErrors(map: Record<string, string | string[]>): { key: string; message: string }[];
  submit(handler: (form: LkValidation) => any | Promise<any>): Promise<LkValidationSubmitResult>;
  add(...components: (any | any[])[]): LkValidation;
  remove(...components: (any | any[])[]): LkValidation;
  destroy(): void;
}

/** Validates a group of validateable components together (any object exposing `validate()`). */
export function lkValidation(...args: (any | any[] | LkValidationOptions)[]): LkValidation;
