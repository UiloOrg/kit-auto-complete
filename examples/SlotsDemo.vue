<script setup lang="ts">
import { UIcon } from '@uilo/kit-icon';

import { UAutoComplete, type AutoCompleteOption } from '@uilo/kit-auto-complete';

const options: AutoCompleteOption[] = [
  { label: '北京', value: 'beijing' },
  { label: '上海', value: 'shanghai' },
  { label: '广州', value: 'guangzhou' },
];
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">输入区与选项</h3>
      <UAutoComplete :options="options" placeholder="搜城市" aria-label="插槽示例">
        <template #prepend>搜</template>
        <template #prefix><UIcon name="search" size="sm" /></template>
        <template #suffix>城市</template>
        <template #append>GO</template>
        <template #option="{ option }">
          <span class="demo-option-label">{{ option.label }}</span>
          <span class="demo-option-value">{{ option.value }}</span>
        </template>
      </UAutoComplete>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">空态与加载态</h3>
      <UAutoComplete
        :options="[]"
        :min-length="0"
        placeholder="输入查看空态"
        empty-text="没有匹配项"
        aria-label="空态插槽"
      >
        <template #empty>换个关键词试试</template>
      </UAutoComplete>
      <UAutoComplete
        :options="options"
        :loading="true"
        :min-length="0"
        placeholder="输入查看加载态"
        aria-label="加载态插槽"
      >
        <template #loading>加载建议中…</template>
      </UAutoComplete>
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-4);
  max-width: var(--uilo-size-420);
}

.demo-item {
  display: grid;
  gap: var(--uilo-space-2);
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.demo-option-label {
  flex: 1;
  min-width: 0;
}

.demo-option-value {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
