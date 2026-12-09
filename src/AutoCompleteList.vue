<script lang="ts">
import type { AutoCompleteOption } from './UAutoComplete.vue';

/** 建议列表属性。 */
export interface AutoCompleteListProps {
  /** listbox id，由外层 combobox 的 aria-controls 引用。 */
  id: string;
  /** 当前建议项。 */
  options: AutoCompleteOption[];
  /** 当前高亮项索引。 */
  activeIndex: number;
  /** 是否加载中。 */
  loading: boolean;
  /** 是否隐藏状态行（加载时保留已有建议）。 */
  hideStatus: boolean;
  /** 空态文案。 */
  emptyText: string;
  /** 加载态文案。 */
  loadingText: string;
  /** 是否限制自身高度并滚动；底部面板由抽屉主体滚动时关闭。 */
  scrollable: boolean;
  /** listbox 可访问名称。 */
  label?: string;
}

/** 建议列表事件。 */
export interface AutoCompleteListEmits {
  /** 选择某一项。 */
  pick: [option: AutoCompleteOption];
  /** 高亮某一项。 */
  activate: [index: number];
}

/** 建议列表插槽。 */
export interface AutoCompleteListSlots {
  /** 自定义选项内容。 */
  option?: (scope: { option: AutoCompleteOption; index: number; active: boolean }) => unknown;
  /** 自定义空态。 */
  empty?: () => unknown;
  /** 自定义加载态。 */
  loading?: () => unknown;
}
</script>

<script setup lang="ts">
withDefaults(defineProps<AutoCompleteListProps>(), {
  label: '',
  hideStatus: false,
});
const emit = defineEmits<AutoCompleteListEmits>();
defineSlots<AutoCompleteListSlots>();

const isDisabled = (option: AutoCompleteOption): boolean => option.disabled === true;

const onPick = (option: AutoCompleteOption): void => {
  if (isDisabled(option)) return;
  emit('pick', option);
};

const onActivate = (option: AutoCompleteOption, index: number): void => {
  if (isDisabled(option)) return;
  emit('activate', index);
};
</script>

<template>
  <div class="u-auto-complete__panel">
    <div
      :id="id"
      class="u-auto-complete__list"
      :class="{ 'is-scrollable': scrollable }"
      :role="!hideStatus && (loading || !options.length) ? 'presentation' : 'listbox'"
      :aria-label="!hideStatus && (loading || !options.length) ? undefined : label || undefined"
      :aria-busy="loading ? 'true' : undefined"
    >
      <div
        v-if="loading && !hideStatus"
        class="u-auto-complete__status"
        role="status"
        aria-live="polite"
      >
        <slot name="loading">{{ loadingText }}</slot>
      </div>
      <div
        v-else-if="!options.length && !hideStatus"
        class="u-auto-complete__status"
        role="status"
        aria-live="polite"
      >
        <slot name="empty">{{ emptyText }}</slot>
      </div>
      <template v-else>
        <div
          v-for="(option, index) in options"
          :id="`${id}-${index}`"
          :key="`${option.value}-${index}`"
          class="u-auto-complete__option"
          :class="{ 'is-active': index === activeIndex, 'is-disabled': isDisabled(option) }"
          role="option"
          :aria-selected="index === activeIndex"
          :aria-disabled="isDisabled(option) ? 'true' : undefined"
          @mousedown.prevent
          @mousemove="onActivate(option, index)"
          @click="onPick(option)"
        >
          <slot name="option" :option="option" :index="index" :active="index === activeIndex">
            <span class="u-auto-complete__option-label">{{ option.label }}</span>
          </slot>
        </div>
      </template>
    </div>
  </div>
</template>

<style scoped>
.u-auto-complete__panel {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.u-auto-complete__list {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-1);
  margin: 0;
  padding: 0;
  min-width: 0;
}

.u-auto-complete__list.is-scrollable {
  max-height: min(var(--uilo-size-320), 50dvh);
  overflow-y: auto;
  overscroll-behavior: contain;
}

.u-auto-complete__status {
  padding: var(--uilo-space-3);
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
  text-align: center;
}

.u-auto-complete__option {
  display: flex;
  align-items: center;
  gap: var(--uilo-space-2);
  min-height: var(--uilo-control-height-md);
  padding: var(--uilo-space-2) var(--uilo-space-3);
  border-radius: var(--uilo-radius-sm);
  color: var(--uilo-color-text-primary);
  cursor: pointer;
  font-size: var(--uilo-font-size-13);
  text-align: left;
}

.u-auto-complete__option.is-active {
  background: var(--uilo-color-bg-accent);
}

.u-auto-complete__option.is-disabled {
  color: var(--uilo-color-text-disabled);
  cursor: not-allowed;
}

.u-auto-complete__option-label {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

@media (hover: hover) and (pointer: fine) {
  .u-auto-complete__option:hover:not(.is-disabled) {
    background: var(--uilo-color-bg-subtle);
  }
}

@media (pointer: coarse), (any-pointer: coarse) {
  .u-auto-complete__option {
    min-height: var(--uilo-size-44);
    font-size: var(--uilo-font-size-16);
  }

  .u-auto-complete__status {
    font-size: var(--uilo-font-size-14);
  }
}

:global(html[data-uilo-touch] .u-auto-complete__option) {
  min-height: var(--uilo-size-44);
  font-size: var(--uilo-font-size-16);
}

:global(html[data-uilo-touch] .u-auto-complete__status) {
  font-size: var(--uilo-font-size-14);
}
</style>
