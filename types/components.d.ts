// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Bambang Yudhotomo — LookUI
// Type declarations for every element-bound component factory in src/js/components/
// (re-exported from src/js/components/index.js). See CLAUDE.md "Design rules" §0/§0b
// for the shared callback/guard conventions these components follow.

// --- Shared local helper types (not exported from core.d.ts; self-contained) -------

type LkText = Record<string, string> | ((key: string, params?: Record<string, any>) => string);

/** A validation rule: a function, a shorthand string ('required' | 'email'), or an options object. */
type LkRule =
  | ((value: any, component: any) => true | string | boolean | Promise<true | string | boolean>)
  | 'required'
  | 'email'
  | {
      required?: boolean;
      email?: boolean;
      min?: number;
      max?: number;
      minLength?: number;
      maxLength?: number;
      pattern?: string | RegExp;
      message?: string;
    };

/** Mixin added by helpers/validation.js's attachValidation() to every validateable component. */
interface LkValidationMixin {
  rules: LkRule[];
  readonly error: string | null;
  readonly hasError: boolean;
  readonly validating: boolean;
  validateOnBlur: boolean;
  validate(): boolean;
  validateAsync(): Promise<boolean>;
  setValidation(message: string): any;
  clearValidation(): any;
}

/** Mixin added by helpers/field.js's applyFieldProps() to native-input-backed form components. */
interface LkFieldMixin {
  name: string;
  label: string;
  readonly labels: Element[];
  required: boolean;
  mandatory: boolean;
  readonly: boolean;
  setError(message: string): void;
  clearError(): void;
  refreshLabels(): void;
}

/** Base returned by every element-bound component via applyBase() (helpers/base.js). */
interface LkBaseComponent {
  readonly el: Element;
  id: string;
  hidden: boolean;
  enabled: boolean;
  destroy(): void;
}

// --- Button ------------------------------------------------------------------------

export interface LkButtonOptions {
  beforeClick?(event: Event, ctx: { source: string; component: LkButton }): boolean | void | Promise<boolean | void>;
  onClick?(event: Event, ctx: { component: LkButton }): void;
}

export interface LkButton extends LkBaseComponent {}

/** Enhance a button element with click guard/callback behavior. */
export function lkButton(el: Element | string, opts?: LkButtonOptions): LkButton;

// --- Modal -------------------------------------------------------------------------

export interface LkModalOptions {
  trigger?: Element | string;
  open?: boolean;
  closeOnEscape?: boolean;
  text?: LkText;
  beforeOpen?(ctx: { source: string; component: LkModal }): boolean | void | Promise<boolean | void>;
  beforeClose?(reason: string, ctx: { source: string; component: LkModal }): boolean | void | Promise<boolean | void>;
  onOpen?(component: LkModal): void;
  onClose?(reason: string, component: LkModal): void;
}

export interface LkModal extends LkBaseComponent {
  text: LkText;
  readonly isOpen: boolean;
  readonly trigger: Element | null;
  open(source?: string): LkModal;
  close(reason?: string): LkModal;
  toggle(): LkModal;
}

/** Manage a modal dialog built from existing markup (open/close/toggle with a trigger). */
export function lkModal(modalEl: Element | string, opts?: LkModalOptions): LkModal;

// --- Form: Textbox, Checkbox, Radio, Switch (src/js/components/form.js) -----------

export interface LkTextboxOptions {
  label?: string;
  name?: string;
  required?: boolean;
  mandatory?: boolean;
  readonly?: boolean;
  type?: string;
  placeholder?: string;
  prepend?: Node | string;
  append?: Node | string;
  autosize?: boolean | { maxRows?: number };
  reveal?: boolean;
  rules?: LkRule[];
  validate?: boolean;
  validateDebounce?: number;
  text?: LkText;
  onInput?(value: string, ctx: { source: 'input'; component: LkTextbox; event: Event }): void;
  onChange?(value: string, ctx: { source: 'change'; component: LkTextbox; event: Event }): void;
  beforeChange?(value: string, ctx: { source: 'change'; component: LkTextbox; event: Event }): boolean | string | void;
}

export interface LkTextbox extends LkBaseComponent, LkFieldMixin, LkValidationMixin {
  value: string;
  type: string;
  prepend: Node | null;
  append: Node | null;
  revealed: boolean;
  text: LkText;
  focus(opts?: FocusOptions): void;
}

/** Enhance an <input>/<textarea> with Look styling, label wrapper, affixes and validation. */
export function lkTextbox(el: Element | string, opts?: LkTextboxOptions): LkTextbox;

export interface LkCheckableOptions {
  label?: string;
  name?: string;
  required?: boolean;
  mandatory?: boolean;
  checked?: boolean;
  text?: LkText;
  beforeChange?(checked: boolean, ctx: { source: 'change'; component: any; event: Event }): boolean | void;
  onChange?(checked: boolean, ctx: { source: 'change'; component: any; event: Event }): void;
}

export interface LkCheckbox extends LkBaseComponent, LkFieldMixin, LkValidationMixin {
  checked: boolean;
  text: LkText;
  toggle(): void;
  focus(opts?: FocusOptions): void;
}

/** Enhance an <input type="checkbox"> with Look styling and validation. */
export function lkCheckbox(el: Element | string, opts?: LkCheckableOptions): LkCheckbox;

export interface LkRadio extends LkBaseComponent, LkFieldMixin, LkValidationMixin {
  checked: boolean;
  text: LkText;
  focus(opts?: FocusOptions): void;
}

/** Enhance an <input type="radio"> with Look styling and group validation. */
export function lkRadio(el: Element | string, opts?: LkCheckableOptions): LkRadio;

export interface LkSwitch extends LkBaseComponent, LkFieldMixin, LkValidationMixin {
  checked: boolean;
  text: LkText;
  toggle(): void;
  focus(opts?: FocusOptions): void;
}

/** Enhance an <input type="checkbox"> as a toggle switch. */
export function lkSwitch(el: Element | string, opts?: LkCheckableOptions): LkSwitch;

// --- Dropdown (src/js/components/dropdown.js) --------------------------------------

export interface LkDropdownOptions {
  label?: string;
  name?: string;
  required?: boolean;
  readonly?: boolean;
  disabled?: boolean;
  placeholder?: string;
  value?: any;
  items?: Array<Record<string, any> | string | number>;
  valueField?: string;
  labelField?: string;
  useInput?: boolean;
  searchPlaceholder?: string;
  debounce?: number;
  clearable?: boolean;
  prepend?: Node | string;
  append?: Node | string;
  infinite?: boolean;
  pageSize?: number;
  transport?: { read: string | ((payload: Record<string, any>, ctx: { signal?: AbortSignal }) => any) };
  server?: { filter?: boolean; selected?: boolean };
  searchParam?: string;
  selectedParam?: string;
  request?: { headers?: Record<string, string>; credentials?: string };
  multiple?: boolean;
  multiselect?: boolean;
  chipColor?: string;
  maxChips?: number;
  closeOnSelect?: boolean;
  onChange?(value: any, ctx: { source: string; component: LkDropdown; item?: any; items?: any[] }): void;
  noResultsText?: string | ((dropdown: LkDropdown) => string | Node) | { icon?: string; title?: string | Node; description?: string | Node; action?: Node };
  loadingText?: string;
  template?(item: any): Node | string;
  selectedTemplate?(item: any): Node | string;
  searchFields?: string[];
  panelWidth?: number | string;
  panelHeight?: number | string;
  panelClass?: string;
  rules?: LkRule[];
  validate?: boolean;
  text?: LkText;
  beforeChange?(value: any, ctx: { source: string; item?: any; items?: any[]; component: LkDropdown }): boolean | any | Promise<boolean | any>;
  beforeOpen?(ctx: { source: string; component: LkDropdown }): boolean | void | Promise<boolean | void>;
  beforeClose?(reason: string, ctx: { source: string; reason: string; component: LkDropdown }): boolean | void | Promise<boolean | void>;
  onOpen?(component: LkDropdown): void;
  onClose?(reason: string, component: LkDropdown): void;
}

export interface LkDropdown extends LkBaseComponent, LkValidationMixin {
  value: any;
  readonly selectedItem: any;
  readonly selectedItems: any[];
  readonly multiple: boolean;
  prepend: Node | null;
  append: Node | null;
  items: Array<Record<string, any>>;
  readonly loading: boolean;
  name: string;
  label: string;
  readonly labels: Element[];
  required: boolean;
  mandatory: boolean;
  readonly: boolean;
  disabled: boolean;
  readonly isOpen: boolean;
  readonly panelEl: Element;
  text: LkText;
  setError(message: string): void;
  clearError(): void;
  refreshLabels(): void;
  open(): void;
  close(): void;
  focus(opts?: FocusOptions): void;
  load(): Promise<void>;
}

/** Custom styled dropdown/select with optional search, transport paging and multi-select. */
export function lkDropdown(el: Element | string, opts?: LkDropdownOptions): LkDropdown;

// --- Phone (src/js/components/phone.js) ---------------------------------------------

export interface LkPhoneCountry { code: string; name?: string; dial: string; flag?: string | Node }

export interface LkPhoneOptions {
  label?: string;
  name?: string;
  countryName?: string;
  value?: string | null;
  country?: string;
  countries?: LkPhoneCountry[];
  preferred?: string[];
  flag?: 'image' | 'emoji' | 'code' | false;
  flagUrl?: string;
  placeholder?: string;
  trunkPrefix?: string;
  minDigits?: number;
  maxDigits?: number;
  required?: boolean;
  readonly?: boolean;
  disabled?: boolean;
  dense?: boolean;
  rules?: LkRule[];
  validate?: boolean;
  invalidMessage?: string;
  onChange?(value: string, ctx: { source: string; component: LkPhone; country: string | null; dial: string | null; number: string; valid: boolean }): void;
  beforeChange?(value: string, ctx: { source: 'input' | 'country'; component: LkPhone; country: string | null; dial: string | null; number: string; valid: boolean }): boolean | void;
  text?: LkText;
}

export interface LkPhone extends LkBaseComponent, LkValidationMixin {
  value: string;
  country: string | null;
  readonly dialCode: string;
  number: string;
  readonly valid: boolean;
  countries: LkPhoneCountry[];
  name: string;
  label: string;
  required: boolean;
  readonly: boolean;
  disabled: boolean;
  readonly dropdown: LkDropdown;
  readonly inputEl: Element;
  text: LkText;
  setError(message: string): void;
  clearError(): void;
  refreshLabels(): void;
  focus(opts?: FocusOptions): void;
}

/** Phone number field: country dropdown (flag + dial code) joined to a digits-only textbox. */
export function lkPhone(el: Element | string, opts?: LkPhoneOptions): LkPhone;
export namespace lkPhone {
  const countries: LkPhoneCountry[];
}

// --- TextPop (src/js/components/textPop.js) -----------------------------------------

export interface LkTextPopOptions {
  dataSource?: any;
  columns?: Array<Record<string, any>>;
  valueField?: string;
  textField?: string;
  displayText?(row: any): string;
  multiple?: boolean;
  maxChips?: number;
  chipColor?: string;
  value?: any;
  label?: string;
  name?: string;
  mode?: 'modal' | 'proxy';
  title?: string;
  searchPlaceholder?: string;
  clearable?: boolean;
  pageable?: boolean | Record<string, any>;
  pageSize?: number;
  height?: number | string;
  popupWidth?: number;
  table?: Record<string, any>;
  required?: boolean;
  readonly?: boolean;
  disabled?: boolean;
  dense?: boolean;
  onChange?(value: any, ctx: { source: string; component: LkTextPop; item?: any; items?: any[] }): void;
  rules?: LkRule[];
  validate?: boolean;
  onOpen?(component: LkTextPop): void;
  onClose?(reason: string, component: LkTextPop): void;
  beforeChange?(value: any, ctx: { source: string; component: LkTextPop; item?: any; items?: any[] }): boolean | any | Promise<boolean | any>;
  beforeOpen?(ctx: { source: string; component: LkTextPop }): boolean | void | Promise<boolean | void>;
  beforeClose?(reason: string, ctx: { source: string; reason: string; component: LkTextPop }): boolean | void | Promise<boolean | void>;
  text?: LkText;
}

export interface LkTextPop extends LkBaseComponent, LkValidationMixin {
  value: any;
  readonly selectedRows: any[];
  text: string | LkText;
  readonly texts: LkText;
  readonly multiple: boolean;
  readonly mode: 'modal' | 'proxy';
  readonly isOpen: boolean;
  readonly dataSource: any;
  readonly grid: any;
  name: string;
  label: string;
  required: boolean;
  readonly: boolean;
  disabled: boolean;
  open(): void;
  close(): void;
  clear(): void;
  focus(opts?: FocusOptions): void;
  setError(message: string): void;
  clearError(): void;
  refreshLabels(): void;
}

/** Lookup field: opens an overlay with search + read-only lkTable to pick one or many records. */
export function lkTextPop(el: Element | string, opts?: LkTextPopOptions): LkTextPop;

// --- Upload (src/js/components/upload.js) -------------------------------------------

export interface LkUploadOptions {
  mode?: 'field' | 'box';
  accept?: string;
  maxSize?: number | string;
  multiple?: boolean;
  multi?: boolean;
  maxFiles?: number;
  label?: string;
  name?: string;
  required?: boolean;
  readonly?: boolean;
  disabled?: boolean;
  dense?: boolean;
  placeholder?: string;
  hint?: string | false;
  listCollapsed?: boolean;
  listCollapsible?: boolean;
  messages?: { type?: string | ((file: File) => string); size?: string | ((file: File) => string); count?: string | ((file: File) => string) };
  rules?: LkRule[];
  validate?: boolean;
  validateDebounce?: number;
  onChange?(value: File | File[] | null, ctx: { source: string; component: LkUpload; added: File[]; removed: File[] }): void;
  onReject?(rejected: Array<{ file: File; reason: 'type' | 'size' | 'count'; message: string }>, ctx: { component: LkUpload }): boolean | void;
  text?: LkText;
  beforeAdd?(files: File[], ctx: { source: string; component: LkUpload }): boolean | File[] | Promise<boolean | File[]>;
  beforeRemove?(files: File[], ctx: { source: string; component: LkUpload }): boolean | File[] | Promise<boolean | File[]>;
  beforeBrowse?(ctx: { source: string; component: LkUpload }): boolean | void;
}

export interface LkUpload extends LkBaseComponent, LkValidationMixin {
  value: File | File[] | null;
  readonly files: File[];
  readonly multiple: boolean;
  readonly mode: 'field' | 'box';
  accept: string;
  maxSize: number | null;
  text: LkText;
  name: string;
  label: string;
  readonly labels: Element[];
  required: boolean;
  mandatory: boolean;
  readonly: boolean;
  disabled: boolean;
  readonly rootEl: Element;
  readonly triggerEl: Element;
  setError(message: string): void;
  clearError(): void;
  refreshLabels(): void;
  focus(opts?: FocusOptions): void;
  browse(): void;
  add(files: File | File[]): void;
  remove(target: number | File): void;
  clear(): void;
  toggleList(force?: boolean): void;
}

/** Enhance <input type="file"> as a field (chips) or drag-and-drop box. */
export function lkUpload(el: Element | string, opts?: LkUploadOptions): LkUpload;
export function parseSize(v: number | string | null | undefined): number | null;
export function formatBytes(n: number, opts?: { units?: string[]; locale?: string }): string;

// --- Number (src/js/components/number.js) -------------------------------------------

export interface LkNumberOptions {
  value?: number | null;
  min?: number;
  max?: number;
  step?: number;
  decimals?: number | { min?: number; max?: number };
  format?: 'decimal' | 'currency' | 'percent' | 'unit';
  currency?: string;
  currencyDisplay?: string;
  unit?: string;
  unitDisplay?: string;
  locale?: string;
  formatOptions?: Record<string, any>;
  prefix?: string | Node;
  suffix?: string | Node;
  spinners?: boolean;
  wheel?: boolean;
  allowEmpty?: boolean;
  clamp?: boolean;
  round?: boolean;
  label?: string;
  name?: string;
  placeholder?: string;
  required?: boolean;
  readonly?: boolean;
  disabled?: boolean;
  dense?: boolean;
  rules?: LkRule[];
  validate?: boolean;
  onChange?(value: number | null, ctx: { source: 'input' | 'spin' | 'wheel' | 'api'; component: LkNumber; display: string }): void;
  beforeChange?(value: number | null, ctx: { source: string; component: LkNumber; display: string }): boolean | number | null | void | Promise<boolean | number | null | void>;
  text?: LkText;
}

export interface LkNumber extends LkBaseComponent, LkValidationMixin {
  value: number | null;
  readonly display: string;
  min: number | null;
  max: number | null;
  step: number;
  locale: string;
  text: LkText;
  name: string;
  label: string;
  readonly labels: Element[];
  required: boolean;
  mandatory: boolean;
  readonly: boolean;
  disabled: boolean;
  readonly rootEl: Element;
  readonly inputEl: Element;
  readonly hiddenEl: Element;
  prefix: Node | null;
  suffix: Node | null;
  setError(message: string): void;
  clearError(): void;
  refreshLabels(): void;
  focus(opts?: FocusOptions): void;
  setValue(value: number | string | null, source?: string): void;
  stepUp(n?: number): void;
  stepDown(n?: number): void;
  clear(): void;
}

/** Numeric / currency / percent / unit field with locale formatting and optional spinners. */
export function lkNumber(el: Element | string, opts?: LkNumberOptions): LkNumber;

// --- Time (src/js/components/time.js) ------------------------------------------------

export interface LkTimeOptions {
  value?: string | Date | null;
  format?: 12 | 24;
  minuteStep?: number;
  seconds?: boolean;
  min?: string;
  max?: string;
  locale?: string;
  placement?: string;
  zIndex?: number | string;
  label?: string;
  name?: string;
  placeholder?: string;
  required?: boolean;
  readonly?: boolean;
  disabled?: boolean;
  dense?: boolean;
  rules?: LkRule[];
  validate?: boolean;
  onChange?(value: string | null, ctx: { source: 'confirm' | 'input' | 'now' | 'api'; component: LkTime; display: string; iso: string | null }): void;
  onConfirm?(value: string | null, ctx: { component: LkTime; display: string; iso: string | null }): void;
  onOpen?(component: LkTime): void;
  onClose?(reason: string, component: LkTime): void;
  beforeOpen?(ctx: { source: string; component: LkTime }): boolean | void | Promise<boolean | void>;
  beforeClose?(reason: string, ctx: { source: string; component: LkTime }): boolean | void | Promise<boolean | void>;
  beforeChange?(value: string | null, ctx: { source: string; component: LkTime; display: string; iso: string | null }): boolean | string | void | Promise<boolean | string | void>;
  beforeConfirm?(value: string | null, ctx: { source: 'confirm'; component: LkTime }): boolean | string | void | Promise<boolean | string | void>;
  text?: LkText;
}

export interface LkTime extends LkBaseComponent, LkValidationMixin {
  value: string | null;
  readonly display: string;
  readonly iso: string | null;
  readonly date: Date | null;
  format: 12 | 24;
  minuteStep: number;
  seconds: boolean;
  min: string | null;
  max: string | null;
  locale: string;
  text: LkText;
  name: string;
  label: string;
  readonly labels: Element[];
  required: boolean;
  mandatory: boolean;
  readonly: boolean;
  disabled: boolean;
  readonly isOpen: boolean;
  readonly rootEl: Element;
  readonly panelEl: Element;
  readonly inputEl: Element;
  readonly hiddenEl: Element;
  setError(message: string): void;
  clearError(): void;
  refreshLabels(): void;
  focus(opts?: FocusOptions): void;
  open(): LkTime;
  close(reason?: string): LkTime;
  toggle(): LkTime;
  setValue(value: string | Date | null, source?: string): void;
  clear(): void;
}

/** Time-of-day field: typed entry (lenient) + a clock button opening a popup picker. */
export function lkTime(el: Element | string, opts?: LkTimeOptions): LkTime;

// --- Color (src/js/components/color.js) ----------------------------------------------

export interface LkColorRgb { r: number; g: number; b: number; a: number }
export interface LkColorHsl { h: number; s: number; l: number; a: number }

export interface LkColorOptions {
  value?: string | null;
  swatches?: Array<string | { value: string; label?: string }>;
  alpha?: boolean;
  format?: 'hex' | 'rgb' | 'hsl';
  custom?: boolean;
  clearable?: boolean;
  placement?: string;
  zIndex?: number | string;
  label?: string;
  name?: string;
  placeholder?: string;
  required?: boolean;
  readonly?: boolean;
  disabled?: boolean;
  dense?: boolean;
  rules?: LkRule[];
  validate?: boolean;
  onChange?(value: string | null, ctx: { source: 'swatch' | 'custom' | 'input' | 'clear' | 'api'; component: LkColor; rgb: LkColorRgb | null; hsl: LkColorHsl | null; display: string }): void;
  onOpen?(component: LkColor): void;
  onClose?(reason: string, component: LkColor): void;
  beforeOpen?(ctx: { source: string; component: LkColor }): boolean | void | Promise<boolean | void>;
  beforeClose?(reason: string, ctx: { source: string; component: LkColor }): boolean | void | Promise<boolean | void>;
  beforeChange?(value: string | null, ctx: { source: string; component: LkColor; rgb: LkColorRgb | null; hsl: LkColorHsl | null; display: string }): boolean | string | void | Promise<boolean | string | void>;
  text?: LkText;
}

export interface LkColor extends LkBaseComponent, LkValidationMixin {
  value: string | null;
  readonly rgb: LkColorRgb | null;
  readonly hsl: LkColorHsl | null;
  readonly display: string;
  format: 'hex' | 'rgb' | 'hsl';
  alpha: boolean;
  clearable: boolean;
  swatches: string[];
  text: LkText;
  name: string;
  label: string;
  readonly labels: Element[];
  required: boolean;
  mandatory: boolean;
  readonly: boolean;
  disabled: boolean;
  readonly isOpen: boolean;
  readonly rootEl: Element;
  readonly panelEl: Element;
  readonly inputEl: Element;
  readonly hiddenEl: Element;
  setError(message: string): void;
  clearError(): void;
  refreshLabels(): void;
  focus(opts?: FocusOptions): void;
  open(): LkColor;
  close(reason?: string): LkColor;
  toggle(): LkColor;
  setValue(value: string | null, source?: string): void;
  clear(): void;
}

/** Colour field: swatch + text input + popup (presets, native picker, optional alpha slider). */
export function lkColor(el: Element | string, opts?: LkColorOptions): LkColor;
export function parseColor(input: string | { r: number; g: number; b: number; a?: number } | null | undefined): LkColorRgb | null;

// --- Segmented (src/js/components/segmented.js) -------------------------------------

export interface LkSegmentedItem { value: any; label?: string; icon?: string; disabled?: boolean; title?: string }

export interface LkSegmentedOptions {
  items?: LkSegmentedItem[];
  multiple?: boolean;
  value?: any;
  name?: string;
  size?: 'sm' | 'md' | 'lg';
  dense?: boolean;
  block?: boolean;
  label?: string;
  required?: boolean;
  readonly?: boolean;
  disabled?: boolean;
  rules?: LkRule[];
  validate?: boolean;
  onChange?(value: any, ctx: { source: 'click' | 'keyboard' | 'api'; component: LkSegmented; item: LkSegmentedItem | null }): void;
  beforeChange?(value: any, ctx: { source: string; component: LkSegmented; item: LkSegmentedItem | null }): boolean | any | Promise<boolean | any>;
  text?: LkText;
}

export interface LkSegmented extends LkBaseComponent, LkValidationMixin {
  value: any;
  readonly item: LkSegmentedItem | null;
  readonly items: LkSegmentedItem[];
  readonly multiple: boolean;
  name: string;
  label: string;
  readonly labels: Element[];
  required: boolean;
  mandatory: boolean;
  readonly: boolean;
  disabled: boolean;
  text: LkText;
  readonly indicatorEl: Element;
  setError(message: string): void;
  clearError(): void;
  refreshLabels(): void;
  focus(opts?: FocusOptions): void;
  setValue(value: any, source?: string): void;
  get(value: any): Element | null;
  add(spec: LkSegmentedItem, index?: number): LkSegmented;
  remove(value: any): LkSegmented;
  enable(value: any): LkSegmented;
  disable(value: any): LkSegmented;
}

/** Segmented button group (single = radiogroup with sliding indicator, or multiple toggles). */
export function lkSegmented(el: Element | string, opts?: LkSegmentedOptions): LkSegmented;

// --- Autocomplete (src/js/components/autocomplete.js) --------------------------------

export interface LkAutocompleteOptions {
  source?: any[] | any | ((query: string, ctx: { signal?: AbortSignal; component: LkAutocomplete }) => any[] | Promise<any[]>);
  textField?: string;
  valueField?: string;
  limit?: number;
  minChars?: number;
  delay?: number;
  match?: 'contains' | 'startsWith' | ((item: any, query: string) => boolean);
  template?(item: any, ctx: { query: string; index: number; component: LkAutocomplete }): Node | string;
  forceSelection?: boolean;
  openOnFocus?: boolean;
  autoSelectFirst?: boolean;
  noResults?: boolean | string | ((ac: LkAutocomplete) => string | Node) | { icon?: string; title?: string | Node; description?: string | Node; action?: Node };
  loading?: boolean | ((ac: LkAutocomplete) => string | Node) | { icon?: string; title?: string | Node; description?: string | Node; action?: Node };
  valueName?: string;
  panelWidth?: number | string;
  panelClass?: string;
  label?: string;
  name?: string;
  placeholder?: string;
  required?: boolean;
  readonly?: boolean;
  disabled?: boolean;
  dense?: boolean;
  rules?: LkRule[];
  validate?: boolean;
  validateDebounce?: number;
  text?: LkText;
  onChange?(value: string, ctx: { source: 'input' | 'select' | 'clear' | 'revert' | 'api'; component: LkAutocomplete; item: any | null }): void;
  onOpen?(component: LkAutocomplete): void;
  onClose?(reason: string, component: LkAutocomplete): void;
  onLoad?(items: any[], ctx: { query: string; component: LkAutocomplete }): void;
  onError?(error: any, ctx: { query: string; component: LkAutocomplete }): void;
  beforeChange?(value: string, ctx: { source: string; item: any | null; component: LkAutocomplete }): boolean | string | void | Promise<boolean | string | void>;
  beforeOpen?(ctx: { source: string; component: LkAutocomplete }): boolean | void;
  beforeClose?(reason: string, ctx: { source: string; component: LkAutocomplete }): boolean | string | void | Promise<boolean | string | void>;
  anchor?: Element | string;
  embedded?: boolean;
}

export interface LkAutocomplete extends LkBaseComponent {
  value: string;
  readonly item: any | null;
  readonly items: any[];
  readonly isOpen: boolean;
  readonly loading: boolean;
  source: LkAutocompleteOptions['source'];
  minChars: number;
  text: LkText;
  name: string;
  readonly: boolean;
  disabled: boolean;
  readonly panelEl: Element;
  readonly listEl: Element;
  label?: string;
  readonly labels?: Element[];
  required?: boolean;
  mandatory?: boolean;
  setError?(message: string): void;
  clearError?(): void;
  refreshLabels?(): void;
  open(): void;
  close(): void;
  search(query?: string): void;
  setValue(value: string): void;
  clear(): void;
  focus(opts?: FocusOptions): void;
  validate?(): boolean;
  validateAsync?(): Promise<boolean>;
  setValidation?(message: string): any;
  clearValidation?(): any;
  readonly error?: string | null;
  readonly hasError?: boolean;
}

/** Text input + suggestion popup (ARIA combobox/listbox), array/dataSource/function source. */
export function lkAutocomplete(el: Element | string, opts?: LkAutocompleteOptions): LkAutocomplete;

// --- TagInput (src/js/components/tagInput.js) -----------------------------------------

export interface LkTagInputOptions {
  value?: string[];
  tags?: string[];
  separators?: string[];
  addOnBlur?: boolean;
  maxTags?: number;
  allowDuplicates?: boolean;
  caseSensitive?: boolean;
  minLength?: number;
  maxLength?: number;
  validateTag?(tag: string): boolean | string;
  transform?(tag: string): string;
  name?: string;
  placeholder?: string;
  chipColor?: string;
  messageDuration?: number;
  source?: LkAutocompleteOptions['source'];
  autocomplete?: Record<string, any>;
  label?: string;
  required?: boolean;
  readonly?: boolean;
  disabled?: boolean;
  dense?: boolean;
  rules?: LkRule[];
  validate?: boolean;
  validateDebounce?: number;
  text?: LkText;
  onChange?(value: string[], ctx: { source: 'add' | 'paste' | 'remove' | 'clear' | 'api'; component: LkTagInput; added: string[]; removed: string[] }): void;
  onReject?(rejected: Array<{ tag: string; reason: 'duplicate' | 'max' | 'minLength' | 'maxLength' | 'invalid'; message: string }>, ctx: { component: LkTagInput }): boolean | void;
  beforeAdd?(tags: string[], ctx: { source: string; component: LkTagInput }): boolean | string[] | Promise<boolean | string[]>;
  beforeRemove?(tags: string[], ctx: { source: string; component: LkTagInput }): boolean | string[] | Promise<boolean | string[]>;
}

export interface LkTagInput extends LkBaseComponent, LkValidationMixin {
  value: string[];
  tags: string[];
  inputValue: string;
  readonly count: number;
  text: LkText;
  name: string;
  label: string;
  readonly labels: Element[];
  required: boolean;
  mandatory: boolean;
  readonly: boolean;
  disabled: boolean;
  readonly rootEl: Element;
  readonly controlEl: Element;
  readonly autocomplete: LkAutocomplete | null;
  setError(message: string): void;
  clearError(): void;
  refreshLabels(): void;
  focus(opts?: FocusOptions): void;
  add(tags: string | string[]): void;
  remove(target: string | number): void;
  clear(): void;
}

/** Chip-based tag field over an <input>: Enter/comma commits, Backspace removes the last tag. */
export function lkTagInput(el: Element | string, opts?: LkTagInputOptions): LkTagInput;

// --- Editor (src/js/components/editor.js) ---------------------------------------------

export interface LkEditorOptions {
  value?: string;
  label?: string;
  name?: string;
  required?: boolean;
  readonly?: boolean;
  disabled?: boolean;
  dense?: boolean;
  placeholder?: string;
  sanitize?: boolean | ((html: string) => string);
  allowedTags?: string[] | ((tag: string) => boolean);
  allowedAttributes?: string[] | Record<string, string[]> | ((tag: string, attr: string) => boolean);
  encodeForSubmit?: boolean;
  rules?: LkRule[];
  validate?: boolean;
  onChange?(value: string, ctx: { source: 'input' | 'source' | 'api'; component: LkEditor }): void;
  beforeChange?(value: string, ctx: { source: string; component: LkEditor }): boolean | string | void | Promise<boolean | string | void>;
  beforeCommand?(name: string, value: any, ctx: { source: string; component: LkEditor }): boolean | any | Promise<boolean | any>;
  beforeSourceToggle?(toSource: boolean, ctx: { source: string; component: LkEditor }): boolean | void | Promise<boolean | void>;
  text?: LkText;
  toolbarItems?: Array<string | Record<string, any>>;
  excludeToolbarItems?: string[];
}

export interface LkEditor extends LkBaseComponent, LkValidationMixin {
  value: string;
  text: LkText;
  name: string;
  label: string;
  readonly labels: Element[];
  required: boolean;
  mandatory: boolean;
  readonly: boolean;
  disabled: boolean;
  readonly isSource: boolean;
  readonly rootEl: Element;
  readonly surfaceEl: Element;
  readonly sourceEl: Element;
  readonly toolbar: any;
  setError(message: string): void;
  clearError(): void;
  refreshLabels(): void;
  focus(opts?: FocusOptions): void;
  getValue(opts?: { encode?: boolean }): string;
  setValue(value: string, opts?: { encoded?: boolean }): void;
  toggleSource(force?: boolean): LkEditor;
  setToolbarItems(items: Array<string | Record<string, any>>): LkEditor;
  addToolbarItem(item: Record<string, any>, index?: number): LkEditor;
  removeToolbarItem(id: string): LkEditor;
}

/** WYSIWYG rich-text HTML editor enhancing a <textarea> (toolbar built from lkToolbar). */
export function lkEditor(el: Element | string, opts?: LkEditorOptions): LkEditor;
export function sanitizeHtml(html: string, options?: { allowedTags?: string[] | ((tag: string) => boolean); allowedAttributes?: string[] | Record<string, string[]> | ((tag: string, attr: string) => boolean) }): string;

// --- Icon (src/js/components/icon.js) --------------------------------------------------

export interface LkIconOptions {
  size?: 'xs' | 'sm' | 'lg' | 'xl' | '2xl';
  color?: 'primary' | 'secondary' | 'positive' | 'negative' | 'warning' | 'info' | 'muted';
  className?: string;
  label?: string;
  svg?: string;
}

/** Create an inline icon element (CSS mask-image on .lk-icon). */
export function lkIcon(name: string, opts?: LkIconOptions): HTMLSpanElement;

export interface LkIconsRegistry {
  register(name: string, svg: string): LkIconsRegistry;
  use(set: Record<string, string> | Map<string, string>, opts?: { prefix?: string }): LkIconsRegistry;
  unregister(name: string): LkIconsRegistry;
  reset(): LkIconsRegistry;
  has(name: string): boolean;
  names(opts?: { all?: boolean }): string[];
  get(name: string): string | null;
}

/** Runtime icon registry (`Look.icons`): register/use/unregister/reset/has/names/get. */
export const lkIcons: LkIconsRegistry;
export const LOOK_ICON_NAMES: string[];

// --- Carousel (src/js/components/carousel.js) ------------------------------------------

export interface LkCarouselSlideSpec {
  url?: string;
  select?: string;
  html?: string;
  content?: string | Node | ((host: Element, ctx: any) => any);
  template?: string | Element;
  className?: string;
  label?: string;
}

export interface LkCarouselOptions {
  autoplay?: boolean;
  interval?: number;
  loop?: boolean;
  swipe?: boolean;
  keyboard?: boolean;
  pauseOnHover?: boolean;
  slides?: LkCarouselSlideSpec[] | (() => LkCarouselSlideSpec[] | Promise<LkCarouselSlideSpec[]>) | Promise<LkCarouselSlideSpec[]>;
  lazy?: boolean;
  preload?: number;
  arrows?: boolean;
  indicators?: boolean;
  mode?: 'slide' | 'stack';
  stackDepth?: number;
  stackOffset?: number | string;
  stackScale?: number;
  stackRotate?: number;
  loadingText?: string;
  retryText?: string;
  errorText?: string;
  index?: number;
  text?: LkText;
  beforeChange?(index: number, ctx: { source: string; prev: number; slide: Element; component: LkCarousel }): boolean | number | void | Promise<boolean | number | void>;
  onChange?(index: number, ctx: { source: string; component: LkCarousel; prev: number; slide: Element }): void;
  onLoad?(slideEl: Element, ctx: { index: number; component: LkCarousel }): void;
  onError?(error: any, ctx: { slide: Element | null; index: number; component: LkCarousel }): void;
}

export interface LkCarousel extends LkBaseComponent {
  text: LkText;
  activeIndex: number;
  readonly count: number;
  readonly slides: Element[];
  readonly ready: Promise<void>;
  next(): void;
  prev(): void;
  goTo(index: number): void;
  pause(): void;
  resume(): void;
  reload(index?: number): Promise<any>;
  setSlides(list: LkCarouselSlideSpec[] | (() => any) | Promise<any>, index?: number): Promise<void>;
}

/** Carousel with slide navigation, loop clones, swipe/drag, autoplay and an optional stack mode. */
export function lkCarousel(el: Element | string, opts?: LkCarouselOptions): LkCarousel;

// --- Slider (src/js/components/slider.js) -----------------------------------------------

export interface LkSliderOptions {
  min?: number;
  max?: number;
  value?: number;
  step?: number;
  thickness?: number | string;
  thumbShape?: 'circle' | 'stick';
  text?: LkText;
  beforeChange?(value: number, ctx: { source: string; component: LkSlider; prev: number }): boolean | number | void;
  onChange?(value: number, ctx: { source: string; component: LkSlider; prev: number }): void;
}

export interface LkSlider extends LkBaseComponent {
  text: LkText;
  value: number;
  min: number;
  max: number;
  step: number;
}

/** Enhance a slider container with pointer-drag + keyboard value control. */
export function lkSlider(el: Element | string, opts?: LkSliderOptions): LkSlider;

// --- Tooltip (src/js/components/tooltip.js) ---------------------------------------------

export interface LkTooltipOptions {
  content?: string;
  position?: 'top' | 'bottom' | 'left' | 'right';
  beforeShow?(ctx: { source: 'hover' | 'focus' | 'api'; component: LkTooltip }): boolean | void;
}

export interface LkTooltip extends LkBaseComponent {
  content: string;
  position: 'top' | 'bottom' | 'left' | 'right';
  show(): void;
  hide(): void;
}

/** Enhance a tooltip container (.lk-tooltip) with guarded hover/focus show behavior. */
export function lkTooltip(el: Element | string, opts?: LkTooltipOptions): LkTooltip;

// --- Rating (src/js/components/rating.js) -----------------------------------------------

export interface LkRatingOptions {
  max?: number;
  value?: number;
  readonly?: boolean;
  symbol?: string;
  text?: LkText;
  beforeChange?(value: number, ctx: { source: string; component: LkRating; prev: number }): boolean | number | void | Promise<boolean | number | void>;
  onChange?(value: number, ctx: { source: string; component: LkRating; prev: number }): void;
}

export interface LkRating extends LkBaseComponent {
  text: LkText;
  value: number;
  readonly max: number;
  readonly: boolean;
}

/** Enhance a rating container (.lk-rating) with click-to-rate stars. */
export function lkRating(el: Element | string, opts?: LkRatingOptions): LkRating;

// --- Chip (src/js/components/chip.js) ---------------------------------------------------

export interface LkChipOptions {
  label?: string;
  icon?: string;
  avatar?: string | Element;
  color?: 'primary' | 'secondary' | 'accent' | 'positive' | 'warning' | 'negative' | 'info';
  filled?: boolean;
  outline?: boolean;
  square?: boolean;
  dense?: boolean;
  removable?: boolean;
  removeLabel?: string;
  text?: LkText;
  selected?: boolean;
  disabled?: boolean;
  beforeRemove?(component: LkChip, ctx: { source: string; component: LkChip }): boolean | void | Promise<boolean | void>;
  beforeChange?(selected: boolean, ctx: { source: string; component: LkChip; prev: boolean }): boolean | void | Promise<boolean | void>;
  onRemove?(component: LkChip): boolean | void;
  onChange?(selected: boolean, ctx: { source: string; component: LkChip }): void;
  onClick?(event: Event, ctx: { component: LkChip }): void;
}

export interface LkChip extends LkBaseComponent {
  text: LkText;
  label: string;
  readonly removable: boolean;
  selected: boolean;
  remove(source?: string): boolean | Promise<boolean>;
  toggle(source?: string): void;
}

/** Enhance a chip element with removable/selectable/clickable behavior. */
export function lkChip(el: Element | string, opts?: LkChipOptions): LkChip;

// --- Card (src/js/components/card.js) ---------------------------------------------------

export interface LkCardOptions {
  collapsed?: boolean;
  chevron?: boolean;
  orientation?: 'vertical' | 'horizontal';
  beforeToggle?(nextExpanded: boolean, ctx: { source: string; component: LkCard }): boolean | void | Promise<boolean | void>;
  onOpen?(component: LkCard): void;
  onClose?(reason: string, component: LkCard): void;
}

export interface LkCard extends LkBaseComponent {
  expanded: boolean;
  open(): void;
  close(): void;
  toggle(): void;
}

/** Make a card's header an accordion toggle (slides everything after the header). */
export function lkCard(el: Element | string, opts?: LkCardOptions): LkCard;

// --- Accordion (src/js/components/accordion.js) -----------------------------------------

export interface LkAccordionItemSpec {
  id?: string | number;
  title?: string;
  subtitle?: string;
  content?: string | Node | ((host: Element, ctx: any) => any);
  html?: string;
  template?: string | Element;
  url?: string;
  open?: boolean;
  disabled?: boolean;
}

export interface LkAccordionItem {
  id: string | number | null;
  title: string | undefined;
  readonly el: Element;
  readonly header: Element;
  disabled: boolean;
  readonly built: boolean;
  readonly spec: LkAccordionItemSpec;
}

export interface LkAccordionOptions {
  items?: LkAccordionItemSpec[];
  multiple?: boolean;
  collapsible?: boolean;
  open?: number | string | Array<number | string>;
  variant?: 'separated' | 'bordered' | 'flush';
  flush?: boolean;
  orientation?: 'vertical' | 'horizontal';
  chevron?: boolean;
  dense?: boolean;
  beforeToggle?(nextOpen: boolean, ctx: { item: LkAccordionItem; source: string; component: LkAccordion; reason?: string }): boolean | void | Promise<boolean | void>;
  onChange?(openIds: Array<string | number | null>, ctx: { source: string; component: LkAccordion; item: LkAccordionItem; opened: LkAccordionItem[]; closed: LkAccordionItem[] }): void;
}

export interface LkAccordion extends LkBaseComponent {
  value: Array<string | number | null>;
  readonly items: LkAccordionItem[];
  readonly multiple: boolean;
  get(ref: string | number | Element): LkAccordionItem | null;
  open(ref: string | number | Element): void;
  close(ref: string | number | Element): void;
  toggle(ref: string | number | Element): void;
  openAll(): void;
  closeAll(): void;
  enable(ref: string | number | Element): void;
  disable(ref: string | number | Element): void;
  add(spec: LkAccordionItemSpec, index?: number): LkAccordionItem;
  remove(ref: string | number | Element): void;
}

/** Group several .lk-card accordion panels with single/multiple-open coordination. */
export function lkAccordion(el: Element | string, opts?: LkAccordionOptions): LkAccordion;

// --- List (src/js/components/list.js) ---------------------------------------------------

export interface LkListOptions {
  accordion?: boolean;
  collapseSiblings?: boolean;
  beforeToggle?(open: boolean, ctx: { item: Element; depth: number; source: 'click' | 'keyboard' | 'api'; component: LkList }): boolean | void | Promise<boolean | void>;
  onToggle?(ctx: { item: Element; open: boolean; depth: number; origin: string; component: LkList }): void;
}

export interface LkList extends LkBaseComponent {
  readonly branches: Element[];
  open(target: Element | string | number): boolean;
  close(target: Element | string | number): boolean;
  toggle(target: Element | string | number, origin?: string): boolean;
  closeAll(): void;
}

/** Enhance a list with nested submenu accordion behavior (sidebar / nested menu trees). */
export function lkList(el: Element | string, opts?: LkListOptions): LkList;

// --- Pagination (src/js/components/pagination.js) ---------------------------------------

export interface LkPaginationOptions {
  totalPages?: number | null;
  page?: number;
  hasNext?: boolean;
  hasPrevious?: boolean;
  maxVisible?: number;
  text?: LkText;
  beforeChange?(page: number, ctx: { source: string; component: LkPagination; prev: number }): boolean | number | void | Promise<boolean | number | void>;
  onChange?(page: number, ctx: { source: string; component: LkPagination; prev: number }): void;
}

export interface LkPagination extends LkBaseComponent {
  text: LkText;
  page: number;
  totalPages: number | null;
  hasNext: boolean | null;
  hasPrevious: boolean | null;
}

/** Enhance a pagination container (.lk-pagination <ul>) with page navigation. */
export function lkPagination(el: Element | string, opts?: LkPaginationOptions): LkPagination;

// --- Progress (src/js/components/progress.js) --------------------------------------------

export interface LkProgressOptions {
  value?: number;
  max?: number;
  indeterminate?: boolean;
  text?: LkText;
}

export interface LkProgress extends LkBaseComponent {
  text: LkText;
  value: number;
  max: number;
  indeterminate: boolean;
}

/** Enhance a progress bar (.lk-progress) with imperative value control. */
export function lkProgress(el: Element | string, opts?: LkProgressOptions): LkProgress;

// --- Splitter (src/js/components/splitter.js) ---------------------------------------------

export interface LkSplitterOptions {
  sizes?: number[];
  minSize?: number;
  text?: LkText;
  beforeResize?(ctx: { source: string; component: LkSplitter; handle: Element; index: number }): boolean | void;
}

export interface LkSplitter extends LkBaseComponent {
  text: LkText;
  sizes: number[];
}

/** Enhance a splitter container (.lk-splitter) with drag-to-resize panes. */
export function lkSplitter(el: Element | string, opts?: LkSplitterOptions): LkSplitter;

// --- Tabs (src/js/components/tabs.js) -------------------------------------------------------

export interface LkTabSpec {
  name?: string;
  title?: string | Node;
  icon?: string;
  badge?: string | number;
  disabled?: boolean;
  content?: string | Node | ((panel: Element, ctx: any) => any);
  html?: string;
  url?: string;
  template?: string | Element;
  panel?: Element | string;
  render?: 'lazy' | 'eager' | 'active' | 'once' | 'always' | 'each' | 'first' | 'reload';
  select?: string;
  fetchOptions?: Record<string, any>;
  transform?(doc: Document): any;
  scripts?: boolean;
  active?: boolean;
}

export interface LkTab {
  name: string | null;
  readonly index: number;
  title: string;
  readonly el: Element;
  readonly panel: Element;
  disabled: boolean;
  readonly options: LkTabSpec;
}

export interface LkTabsOptions {
  tabs?: LkTabSpec[];
  container?: Element | string;
  orientation?: 'horizontal' | 'vertical';
  vertical?: boolean;
  variant?: 'line' | 'pill' | 'box';
  hideTabs?: boolean;
  anchors?: string | Element[] | NodeListOf<Element>;
  render?: 'lazy' | 'eager' | 'active' | 'once' | 'always' | 'each' | 'first' | 'reload';
  active?: string | number;
  activation?: 'auto' | 'manual';
  fill?: boolean;
  dense?: boolean;
  loadingText?: string;
  retryText?: string;
  errorText?: string;
  text?: LkText;
  beforeChange?(next: LkTab, ctx: { prev: LkTab | null; source: string; component: LkTabs }): boolean | LkTab | string | void | Promise<boolean | LkTab | string | void>;
  beforeRemove?(tab: LkTab, ctx: { source: string; component: LkTabs }): boolean | void | Promise<boolean | void>;
  onChange?(name: string | null, ctx: { source: string; component: LkTabs; prev: string | null; tab: LkTab }): void;
  onLoad?(panel: Element, ctx: { name: string | null; tab: LkTab; component: LkTabs }): void;
  onError?(error: any, ctx: { name: string | null; panel: Element; tab: LkTab; component: LkTabs }): void;
}

export interface LkTabs extends LkBaseComponent {
  active: string | number | null;
  activeIndex: number;
  readonly tabs: LkTab[];
  readonly count: number;
  readonly list: Element;
  readonly container: Element;
  text: LkText;
  select(ref: string | number | LkTab): boolean;
  get(ref: string | number | LkTab): LkTab | null;
  panel(ref: string | number | LkTab): Element | null;
  reload(ref?: string | number | LkTab): Promise<any>;
  disable(ref: string | number | LkTab): LkTabs;
  enable(ref: string | number | LkTab): LkTabs;
  add(spec: LkTabSpec, index?: number): LkTab;
  remove(ref: string | number | LkTab, source?: string): boolean | Promise<boolean>;
}

/** Tab list (built from options or an existing <ul>/<ol>) plus one panel per tab. */
export function lkTabs(el: Element | string, opts?: LkTabsOptions): LkTabs;
