<script setup lang="ts">
import { ref } from 'vue';

import { UAutoComplete, type AutoCompleteOption } from '@uilo/kit-auto-complete';

const options: AutoCompleteOption[] = [
  { label: '北京', value: '北京' },
  { label: '上海', value: '上海' },
  { label: '广州', value: '广州' },
  { label: '杭州', value: '杭州' },
  { label: '成都', value: '成都' },
];
const loading = ref(false);
</script>

<template>
  <div class="demo">
    <UAutoComplete :options="options" model-value="北京" disabled aria-label="禁用" />
    <UAutoComplete :options="options" model-value="上海" read-only aria-label="只读" />
    <button type="button" class="demo-button" @click="loading = !loading">
      {{ loading ? '关闭加载' : '开启加载' }}
    </button>
    <UAutoComplete
      :options="options"
      :loading="loading"
      :min-length="0"
      placeholder="点击查看加载态"
      aria-label="加载态"
    />
    <UAutoComplete
      id="auto-hide-loading"
      :options="options"
      :loading="true"
      hide-loading
      :min-length="0"
      placeholder="加载时保留已有建议"
      aria-label="隐藏加载文案"
    />
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-3);
  max-width: var(--uilo-size-420);
}

.demo-button {
  justify-self: start;
  min-height: var(--uilo-control-height-sm);
  padding: 0 var(--uilo-space-3);
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-primary);
  cursor: pointer;
  font: inherit;
}

@media (hover: hover) and (pointer: fine) {
  .demo-button:hover {
    background: var(--uilo-color-bg-subtle);
  }
}
</style>
