<script lang="ts">
/**
 * 联想选项。
 * @en Suggestion option.
 */
export interface AutoCompleteOption {
  /**
   * 选项值，选中后写入 `modelValue`。
   * @en Option value written to `modelValue` when selected.
   */
  value: string;
  /**
   * 选项展示文本。
   * @en Display text.
   */
  label: string;
  /**
   * 是否禁用。
   * @en Whether disabled.
   */
  disabled?: boolean;
}

/**
 * 本地选项过滤函数。
 * @en Local option filter function.
 */
export type AutoCompleteFilter = (query: string, option: AutoCompleteOption) => boolean;

/**
 * 内部输入框配置。
 * @en Internal input configuration.
 */
export interface AutoCompleteInputPart {
  /**
   * 输入框 props。
   * @en Input props.
   */
  props?: Partial<InputProps>;
  /**
   * 输入框事件。
   * @en Input events.
   */
  events?: EventHandlers<InputEmits>;
  /**
   * 输入框插槽。
   * @en Input slots.
   */
  slots?: Pick<InputSlots, 'prepend' | 'prefix' | 'suffix' | 'append'>;
}

/**
 * 内部气泡配置。
 * @en Internal popover configuration.
 */
export interface AutoCompletePopoverPart {
  /**
   * 气泡 props。
   * @en Popover props.
   */
  props?: Partial<PopoverProps>;
  /**
   * 气泡事件。
   * @en Popover events.
   */
  events?: EventHandlers<PopoverEmits>;
}

/**
 * 内部组件配置。
 * @en Internal component configuration.
 */
export interface SubComponents {
  /**
   * 内部输入框。
   * @en Internal input.
   */
  input?: AutoCompleteInputPart;
  /**
   * 桌面气泡。
   * @en Desktop popover.
   */
  popover?: AutoCompletePopoverPart;
}

/** 自动完成属性。 */
export interface Props {
  /**
   * 双向绑定值。
   * @default ''
   */
  modelValue?: string;
  /**
   * 本地联想选项。
   * @default []
   */
  options?: AutoCompleteOption[];
  /**
   * 远程联想函数，返回选项数组或 Promise。
   * @default undefined
   */
  fetchSuggestions?: (query: string) => AutoCompleteOption[] | Promise<AutoCompleteOption[]>;
  /**
   * 远程联想防抖毫秒数。
   * @default 300
   */
  debounce?: number;
  /**
   * 触发联想的最短输入长度。
   * @default 1
   */
  minLength?: number;
  /**
   * 有值时展示清空按钮。
   * @default false
   */
  clearable?: boolean;
  /**
   * 聚焦时是否打开建议面板。
   * @default false
   */
  triggerOnFocus?: boolean;
  /**
   * 无高亮项时回车是否选择第一条匹配建议。
   * @default false
   */
  selectWhenUnmatched?: boolean;
  /**
   * 建议面板打开时是否默认高亮第一条可用建议。
   * @default false
   */
  highlightFirstItem?: boolean;
  /**
   * 键盘上下移动是否在首尾循环。
   * @default true
   */
  loopNavigation?: boolean;
  /**
   * 加载时是否隐藏加载状态文案。
   * @default false
   */
  hideLoading?: boolean;
  /**
   * 是否禁用。
   * @default false
   */
  disabled?: boolean;
  /**
   * 是否只读。
   * @default false
   */
  readOnly?: boolean;
  /**
   * 受控加载状态，与远程请求状态合并。
   * @default false
   */
  loading?: boolean;
  /** 占位文本。 */
  placeholder?: string;
  /**
   * 控件高度。
   * @default 'md'
   */
  size?: 'sm' | 'md' | 'lg';
  /**
   * 是否允许保留未命中的自由输入；关闭后失焦会回退到上次提交值。
   * @default true
   */
  allowFreeInput?: boolean;
  /**
   * 最多展示的建议数量；0 表示不限制。
   * @default 10
   */
  maxSuggestions?: number;
  /**
   * 本地选项过滤方式：`false` 关闭过滤，函数自定义匹配。
   * @en Local option filtering: `false` disables filtering, a function customizes matching.
   * @default true
   * @defaultEn true
   */
  filterOption?: boolean | AutoCompleteFilter;
  /**
   * 默认过滤是否区分大小写。
   * @en Whether the default filter is case-sensitive.
   * @default false
   * @defaultEn false
   */
  caseSensitive?: boolean;
  /**
   * 建议面板出现位置。
   * @en Suggested panel placement.
   * @default 'bottom'
   * @defaultEn 'bottom'
   */
  placement?: PopoverProps['placement'];
  /** 无匹配建议时的文案。 */
  emptyText?: string;
  /** 加载中的文案。 */
  loadingText?: string;
  /** 原生 id。 */
  id?: string;
  /** 原生 name。 */
  name?: string;
  /** 无可见标签时的可访问名称。 */
  ariaLabel?: string;
  /** 关联可见标签的 id。 */
  ariaLabelledby?: string;
  /** 关联提示或错误文本的 id。 */
  ariaDescribedby?: string;
  /**
   * 移动面板模式：`auto` 按输入能力切换（触屏内联、桌面气泡）、`popover` 锚定气泡、`inline` 输入框下方内联列表。
   * 兼容值 `sheet` 已废弃，映射为 `inline`。
   * @en Mobile panel mode: `auto` follows the input capability (inline on touch, popover on desktop), `popover` for an anchored popover, `inline` for a list below the field.
   * @default 'auto'
   * @defaultEn 'auto'
   * @deprecated `sheet` 已废弃，请使用 `inline`。
   */
  mobileMode?: 'auto' | 'popover' | 'inline' | 'sheet';
  /**
   * 内部组件配置。
   * @en Internal component configuration.
   */
  subComponents?: SubComponents;
}

/** 自动完成事件。 */
export interface Emits {
  /** 输入值变化。 */
  'update:modelValue': [value: string];
  /** 输入值提交（选中建议、自由输入确认或失焦校验）。 */
  change: [value: string];
  /** 输入关键词变化。 */
  search: [query: string];
  /** 选中某一建议。 */
  select: [option: AutoCompleteOption];
  /**
   * 输入框获得焦点。
   * @en Input focused.
   */
  focus: [];
  /**
   * 输入框失去焦点。
   * @en Input blurred.
   */
  blur: [];
}

/** 自动完成插槽。 */
export interface Slots {
  /** 输入区左侧贴边按钮。 */
  prepend?: () => unknown;
  /** 输入区左侧内容。 */
  prefix?: () => unknown;
  /** 输入区右侧内容。 */
  suffix?: () => unknown;
  /** 输入区右侧贴边按钮。 */
  append?: () => unknown;
  /** 自定义建议项。 */
  option?: (scope: { option: AutoCompleteOption; index: number; active: boolean }) => unknown;
  /** 自定义空态。 */
  empty?: () => unknown;
  /** 自定义加载态。 */
  loading?: () => unknown;
  /** 内部输入框 prepend 插槽。 */
  'sub-component-input-prepend'?: () => unknown;
  /** 内部输入框 prefix 插槽。 */
  'sub-component-input-prefix'?: () => unknown;
  /** 内部输入框 suffix 插槽。 */
  'sub-component-input-suffix'?: () => unknown;
  /** 内部输入框 append 插槽。 */
  'sub-component-input-append'?: () => unknown;
}

/** 自动完成暴露。 */
export interface Expose {
  /** 根元素。 */
  root: HTMLElement | null;
  /** 内部组件实例。 */
  subComponents: {
    input: InputExpose | null;
    popover: PopoverExpose | null;
  };
  /** 聚焦输入框。 */
  focus: () => void;
  /**
   * 让输入框失焦。
   * @en Blur the input.
   */
  blur: () => void;
  /** 打开建议面板。 */
  open: () => void;
  /** 关闭建议面板。 */
  close: () => void;
  /** 清空输入。 */
  clear: () => void;
}
</script>

<script setup lang="ts">
import {
  useComponentDefaults,
  useComponentProps,
  useComponentSize,
  useInputMode,
  useUiloLocale,
} from '@uilo/kit-config';
import { UInput } from '@uilo/kit-input';
import { UPopover } from '@uilo/kit-popover';
import { mergeSubEvents, mergeSubProps } from '@uilo/kit-sub-components';
import { useId } from '@uilo/kit-use-id';
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue';

import AutoCompleteList from './AutoCompleteList.vue';

import type { InputEmits, InputExpose, InputProps, InputSlots } from '@uilo/kit-input';
import type { PopoverEmits, PopoverExpose, PopoverProps } from '@uilo/kit-popover';
import type { EventHandlers } from '@uilo/kit-sub-components';

const rawProps = withDefaults(defineProps<Props>(), {
  modelValue: '',
  options: () => [],
  fetchSuggestions: undefined,
  debounce: 300,
  minLength: 1,
  clearable: false,
  triggerOnFocus: false,
  selectWhenUnmatched: false,
  highlightFirstItem: false,
  loopNavigation: true,
  hideLoading: false,
  disabled: false,
  readOnly: false,
  loading: false,
  placeholder: '',
  size: 'md',
  mobileMode: undefined,
  allowFreeInput: true,
  maxSuggestions: 10,
  filterOption: true,
  caseSensitive: false,
  placement: 'bottom',
  emptyText: '',
  loadingText: '',
  id: '',
  name: '',
  ariaLabel: '',
  ariaLabelledby: '',
  ariaDescribedby: '',
  subComponents: () => ({}),
});
const emit = defineEmits<Emits>();
const props = useComponentProps('UAutoComplete', rawProps);
const resolvedSize = useComponentSize(props, ['sm', 'md', 'lg'], 'UAutoComplete');
const { locale } = useUiloLocale();
const inputMode = useInputMode();
const pickerDefaults = useComponentDefaults('UPicker');
const resolvedMobileMode = computed(
  () => props.mobileMode ?? pickerDefaults.value?.props?.mobileMode ?? 'auto',
);
const isInline = computed(() => {
  if (resolvedMobileMode.value === 'inline' || resolvedMobileMode.value === 'sheet') return true;
  if (resolvedMobileMode.value === 'popover') return false;
  return inputMode.value.coarsePointer;
});

const rootEl = ref<HTMLElement | null>(null);
const inputRef = ref<InputExpose | null>(null);
const popoverRef = ref<PopoverExpose | null>(null);
const listId = useId('u-auto-complete-list');
const UPDATE_MODEL_VALUE = 'update:modelValue' as const;

const text = ref(String(props.modelValue ?? ''));
const committed = ref(text.value);
const open = ref(false);
const focused = ref(false);
const activeIndex = ref(-1);
const fetched = ref<AutoCompleteOption[]>([]);
const internalLoading = ref(false);
const lastChange = ref<string | null>(null);
let suppressFocusOpen = false;
let searchTimer: ReturnType<typeof setTimeout> | undefined;
let requestId = 0;

const canInteract = computed(() => !props.disabled && !props.readOnly);
const minQueryLength = computed(() => Math.max(0, props.minLength));
const isLoading = computed(() => props.loading || internalLoading.value);
const suggestionLimit = computed(() =>
  props.maxSuggestions > 0 ? props.maxSuggestions : Number.POSITIVE_INFINITY,
);
const allOptions = computed<AutoCompleteOption[]>(() => [...props.options, ...fetched.value]);

const matchLocalOptions = (query: string): AutoCompleteOption[] => {
  const filter = props.filterOption;
  if (filter === false) return props.options;
  if (typeof filter === 'function') {
    return props.options.filter((option) => filter(query, option));
  }
  if (!query) return props.options;
  const keyword = props.caseSensitive ? query : query.toLowerCase();
  return props.options.filter((option) => {
    const label = props.caseSensitive ? option.label : option.label.toLowerCase();
    const value = props.caseSensitive ? option.value : option.value.toLowerCase();
    return label.includes(keyword) || value.includes(keyword);
  });
};

const visibleOptions = computed<AutoCompleteOption[]>(() => {
  if (text.value.length < minQueryLength.value && !props.triggerOnFocus) return [];
  if (props.fetchSuggestions) return fetched.value.slice(0, suggestionLimit.value);
  const matched = matchLocalOptions(text.value.trim());
  return matched.slice(0, suggestionLimit.value);
});

const emptyMessage = computed(() => props.emptyText || locale.value.common.empty);
const loadingMessage = computed(() => props.loadingText || locale.value.common.loading);
const activeId = computed(() =>
  open.value && activeIndex.value >= 0 ? `${listId}-${activeIndex.value}` : undefined,
);

const clearSearchTimer = (): void => {
  if (searchTimer) clearTimeout(searchTimer);
  searchTimer = undefined;
};

const cancelFetch = (): void => {
  clearSearchTimer();
  requestId += 1;
  internalLoading.value = false;
};

const runFetch = async (query: string): Promise<void> => {
  const id = ++requestId;
  try {
    const list = (await props.fetchSuggestions?.(query)) ?? [];
    if (id !== requestId) return;
    fetched.value = [...list];
  } catch {
    if (id === requestId) fetched.value = [];
  } finally {
    if (id === requestId) internalLoading.value = false;
  }
};

const scheduleFetch = (query: string): void => {
  cancelFetch();
  if (query.length < minQueryLength.value) {
    fetched.value = [];
    return;
  }
  internalLoading.value = true;
  if (props.debounce > 0) {
    searchTimer = setTimeout(() => {
      searchTimer = undefined;
      void runFetch(query);
    }, props.debounce);
    return;
  }
  void runFetch(query);
};

const ensureFetch = (): void => {
  if (!props.fetchSuggestions || text.value.length < minQueryLength.value) return;
  if (searchTimer || internalLoading.value) return;
  if (fetched.value.length) return;
  scheduleFetch(text.value);
};

const focusMain = (): void => {
  suppressFocusOpen = true;
  void nextTick(() => {
    inputRef.value?.focus();
    suppressFocusOpen = false;
  });
};

const emitChange = (value: string): void => {
  if (lastChange.value === value) return;
  lastChange.value = value;
  emit('change', value);
};

const openPanel = (): void => {
  if (!canInteract.value) return;
  if (props.fetchSuggestions) ensureFetch();
  open.value = true;
};

const maybeOpen = (): void => {
  if (!canInteract.value) return;
  if (props.fetchSuggestions) ensureFetch();
  if (props.triggerOnFocus || text.value.length >= minQueryLength.value || isLoading.value) {
    open.value = true;
  }
};

const close = (): void => {
  open.value = false;
  activeIndex.value = -1;
  cancelFetch();
};

const move = (delta: number): void => {
  if (!open.value) return;
  const enabled = visibleOptions.value
    .map((option, index) => (option.disabled ? -1 : index))
    .filter((index) => index >= 0);
  if (!enabled.length) return;
  const current = enabled.indexOf(activeIndex.value);
  if (current === -1) {
    const fallback = delta > 0 ? enabled[0] : enabled.at(-1);
    if (fallback !== undefined) activeIndex.value = fallback;
    return;
  }
  const offset = current + delta;
  const position = props.loopNavigation
    ? (offset + enabled.length) % enabled.length
    : Math.min(Math.max(offset, 0), enabled.length - 1);
  const next = enabled[position];
  if (next !== undefined) activeIndex.value = next;
};

const moveEdge = (last: boolean): void => {
  if (!open.value) return;
  const enabled = visibleOptions.value
    .map((option, index) => (option.disabled ? -1 : index))
    .filter((index) => index >= 0);
  if (!enabled.length) return;
  const target = last ? enabled.at(-1) : enabled[0];
  if (target !== undefined) activeIndex.value = target;
};

const pick = (option: AutoCompleteOption): void => {
  if (option.disabled) return;
  text.value = option.value;
  committed.value = option.value;
  lastChange.value = null;
  emit(UPDATE_MODEL_VALUE, option.value);
  emit('select', option);
  emitChange(option.value);
  close();
  focusMain();
};

const clearValue = (): void => {
  if (!canInteract.value) return;
  const hadValue = text.value !== '';
  text.value = '';
  committed.value = '';
  fetched.value = [];
  cancelFetch();
  close();
  if (hadValue) emit(UPDATE_MODEL_VALUE, '');
  emitChange('');
  focusMain();
};

const onModelUpdate = (value: string): void => {
  if (props.disabled) return;
  text.value = value;
  lastChange.value = null;
  activeIndex.value = -1;
  emit(UPDATE_MODEL_VALUE, value);
  emit('search', value);
  if (value.length < minQueryLength.value) {
    if (props.fetchSuggestions) {
      cancelFetch();
      fetched.value = [];
    }
    if (!props.loading) open.value = false;
    return;
  }
  if (props.fetchSuggestions) scheduleFetch(value);
  open.value = true;
};

const onFocus = (): void => {
  focused.value = true;
  emit('focus');
  if (suppressFocusOpen) return;
  if (props.triggerOnFocus) {
    openPanel();
    return;
  }
  maybeOpen();
};

const onBlur = (): void => {
  focused.value = false;
  emit('blur');
  if (isInline.value) close();
};

const onChange = (value: string): void => {
  if (props.disabled || open.value) return;
  if (!props.allowFreeInput) {
    const match = allOptions.value.find((option) => option.value === value);
    if (!match) {
      if (text.value !== committed.value) {
        text.value = committed.value;
        emit(UPDATE_MODEL_VALUE, committed.value);
      }
      return;
    }
    committed.value = match.value;
  } else {
    committed.value = value;
  }
  emitChange(value);
};

const onClear = (): void => {
  clearValue();
};

const onFieldClick = (event: MouseEvent): void => {
  if (!canInteract.value) return;
  const target = event.target as HTMLElement | null;
  if (
    target?.closest('.u-input__clear, .u-input__prepend, .u-input__append, .u-auto-complete__panel')
  ) {
    return;
  }
  maybeOpen();
};

const moveWithOpen = (event: KeyboardEvent, delta: number): void => {
  event.preventDefault();
  if (!open.value) maybeOpen();
  if (open.value) move(delta);
};

const moveEdgeWithOpen = (event: KeyboardEvent, last: boolean): void => {
  if (!open.value) return;
  event.preventDefault();
  moveEdge(last);
};

const commitOnEnter = (event: KeyboardEvent): void => {
  if (!open.value) {
    if (text.value.length >= minQueryLength.value || isLoading.value) {
      event.preventDefault();
      openPanel();
    }
    return;
  }
  event.preventDefault();
  const option = visibleOptions.value[activeIndex.value];
  if (option) {
    pick(option);
    return;
  }
  if (props.selectWhenUnmatched) {
    const first = visibleOptions.value.find((item) => !item.disabled);
    if (first) {
      pick(first);
      return;
    }
  }
  if (props.allowFreeInput) emitChange(text.value);
  close();
};

const closeOnEscape = (event: KeyboardEvent): void => {
  if (!open.value) return;
  event.preventDefault();
  close();
};

const closeOnTab = (): void => {
  if (open.value) close();
};

const keyActions: Record<string, (event: KeyboardEvent) => void> = {
  ArrowDown: (event) => moveWithOpen(event, 1),
  ArrowUp: (event) => moveWithOpen(event, -1),
  Home: (event) => moveEdgeWithOpen(event, false),
  End: (event) => moveEdgeWithOpen(event, true),
  Enter: commitOnEnter,
  Escape: closeOnEscape,
  Tab: closeOnTab,
};

const onKeydown = (event: KeyboardEvent): void => {
  if (!canInteract.value) return;
  keyActions[event.key]?.(event);
};

watch(
  () => props.modelValue,
  (value) => {
    const next = String(value ?? '');
    if (next === text.value) return;
    text.value = next;
    committed.value = next;
  },
);

watch(visibleOptions, () => {
  if (activeIndex.value >= visibleOptions.value.length) activeIndex.value = -1;
});

watch([visibleOptions, open], () => {
  if (!open.value || !props.highlightFirstItem) return;
  const current = visibleOptions.value[activeIndex.value];
  if (activeIndex.value >= 0 && current && !current.disabled) return;
  activeIndex.value = visibleOptions.value.findIndex((option) => !option.disabled);
});

watch(activeIndex, async (index) => {
  if (index < 0) return;
  await nextTick();
  document.getElementById(`${listId}-${index}`)?.scrollIntoView({ block: 'nearest' });
});

watch(
  () => props.loading,
  (value) => {
    if (value && focused.value) open.value = true;
  },
);

onBeforeUnmount(() => {
  cancelFetch();
});

const inputConfigSlots = computed<
  Partial<Pick<InputSlots, 'prepend' | 'prefix' | 'suffix' | 'append'>>
>(() => props.subComponents?.input?.slots ?? {});

const sharedInputProps = computed<Partial<InputProps>>(() => ({
  modelValue: text.value,
  size: resolvedSize.value,
  placeholder: props.placeholder,
  disabled: props.disabled,
  clearable: props.clearable,
  id: props.id || undefined,
  name: props.name,
  autocomplete: 'off',
  ariaLabel: props.ariaLabel,
  ariaLabelledby: props.ariaLabelledby,
  ariaDescribedby: props.ariaDescribedby,
}));

const mainInputProps = computed<Partial<InputProps>>(() =>
  mergeSubProps(props.subComponents?.input?.props, {
    ...sharedInputProps.value,
    clearable: props.clearable,
    readonly: props.readOnly,
  }),
);

const inputEvents = computed(() =>
  mergeSubEvents(props.subComponents?.input?.events, {
    [UPDATE_MODEL_VALUE]: onModelUpdate,
    change: onChange,
    focus: onFocus,
    blur: onBlur,
    clear: onClear,
  }),
);

const comboboxAttrs = computed(() => ({
  role: 'combobox',
  'aria-expanded': open.value ? 'true' : 'false',
  'aria-controls': listId,
  'aria-autocomplete': 'list',
  'aria-haspopup': 'listbox',
  'aria-activedescendant': activeId.value,
}));

const mainInputBindings = computed(() => ({
  ...mainInputProps.value,
  ...comboboxAttrs.value,
}));

const listProps = computed(() => ({
  id: listId,
  options: visibleOptions.value,
  activeIndex: activeIndex.value,
  loading: isLoading.value,
  hideStatus: props.hideLoading && isLoading.value,
  emptyText: emptyMessage.value,
  loadingText: loadingMessage.value,
  scrollable: true,
  label: props.ariaLabel || props.placeholder || undefined,
}));

const popoverProps = computed<Partial<PopoverProps>>(() =>
  mergeSubProps(props.subComponents?.popover?.props, {
    open: !isInline.value && open.value,
    placement: props.placement,
    trigger: 'click',
    label: props.ariaLabel || props.placeholder || undefined,
  }),
);

const popoverEvents = computed(() =>
  mergeSubEvents(props.subComponents?.popover?.events, {
    'update:open': (value: boolean) => {
      if (isInline.value) return;
      open.value = value;
      if (!value) {
        activeIndex.value = -1;
        cancelFetch();
      }
    },
  }),
);

defineExpose({
  get root(): HTMLElement | null {
    return rootEl.value;
  },
  get subComponents() {
    return {
      input: inputRef.value,
      popover: popoverRef.value,
    };
  },
  focus: () => inputRef.value?.focus(),
  blur: () => inputRef.value?.blur(),
  open: openPanel,
  close,
  clear: clearValue,
});
</script>

<template>
  <div
    ref="rootEl"
    class="u-auto-complete"
    :class="[
      `u-auto-complete--${resolvedSize}`,
      {
        'is-disabled': disabled,
        'is-readonly': readOnly,
        'is-open': open,
        'is-inline': isInline,
      },
    ]"
    @click.stop="onFieldClick"
  >
    <UPopover ref="popoverRef" v-bind="popoverProps" v-on="popoverEvents">
      <UInput ref="inputRef" v-bind="mainInputBindings" v-on="inputEvents" @keydown="onKeydown">
        <template v-if="$slots.prepend" #prepend><slot name="prepend" /></template>
        <template v-else-if="$slots['sub-component-input-prepend']" #prepend>
          <slot name="sub-component-input-prepend" />
        </template>
        <template v-else-if="inputConfigSlots.prepend" #prepend>
          <component :is="inputConfigSlots.prepend" />
        </template>
        <template v-if="$slots.prefix" #prefix><slot name="prefix" /></template>
        <template v-else-if="$slots['sub-component-input-prefix']" #prefix>
          <slot name="sub-component-input-prefix" />
        </template>
        <template v-else-if="inputConfigSlots.prefix" #prefix>
          <component :is="inputConfigSlots.prefix" />
        </template>
        <template v-if="$slots.suffix" #suffix><slot name="suffix" /></template>
        <template v-else-if="$slots['sub-component-input-suffix']" #suffix>
          <slot name="sub-component-input-suffix" />
        </template>
        <template v-else-if="inputConfigSlots.suffix" #suffix>
          <component :is="inputConfigSlots.suffix" />
        </template>
        <template v-if="$slots.append" #append><slot name="append" /></template>
        <template v-else-if="$slots['sub-component-input-append']" #append>
          <slot name="sub-component-input-append" />
        </template>
        <template v-else-if="inputConfigSlots.append" #append>
          <component :is="inputConfigSlots.append" />
        </template>
      </UInput>

      <template v-if="!isInline" #content>
        <AutoCompleteList v-bind="listProps" @pick="pick" @activate="activeIndex = $event">
          <template v-if="$slots.option" #option="scope">
            <slot name="option" v-bind="scope" />
          </template>
          <template v-if="$slots.empty" #empty><slot name="empty" /></template>
          <template v-if="$slots.loading" #loading><slot name="loading" /></template>
        </AutoCompleteList>
      </template>
    </UPopover>

    <div v-if="isInline && open" class="u-auto-complete__inline">
      <AutoCompleteList v-bind="listProps" @pick="pick" @activate="activeIndex = $event">
        <template v-if="$slots.option" #option="scope">
          <slot name="option" v-bind="scope" />
        </template>
        <template v-if="$slots.empty" #empty><slot name="empty" /></template>
        <template v-if="$slots.loading" #loading><slot name="loading" /></template>
      </AutoCompleteList>
    </div>
  </div>
</template>

<style scoped>
.u-auto-complete {
  position: relative;
  display: block;
  width: 100%;
  max-width: 100%;
  min-width: 0;
}

.u-auto-complete :deep(.u-popover__trigger) {
  display: flex;
  width: 100%;
}

.u-auto-complete.is-disabled {
  cursor: not-allowed;
}

.u-auto-complete__inline {
  box-sizing: border-box;
  width: 100%;
  margin-top: var(--uilo-space-1);
  overflow: hidden;
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
  box-shadow: var(--uilo-shadow-sm);
}

.u-auto-complete__inline :deep(.u-auto-complete__panel) {
  padding: var(--uilo-space-1) var(--uilo-space-2);
}
</style>
