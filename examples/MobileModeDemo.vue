<script setup lang="ts">
import { UAutoComplete, type AutoCompleteOption } from '@uilo/kit-auto-complete';

const options: AutoCompleteOption[] = [
  { label: '北京', value: '北京' },
  { label: '上海', value: '上海' },
  { label: '广州', value: '广州' },
];
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">自动</h3>
      <UAutoComplete
        :options="options"
        :min-length="0"
        mobile-mode="auto"
        placeholder="按输入能力切换"
        aria-label="自动面板"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">气泡</h3>
      <UAutoComplete
        :options="options"
        :min-length="0"
        mobile-mode="popover"
        placeholder="始终使用气泡"
        aria-label="气泡面板"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">内联列表</h3>
      <UAutoComplete
        :options="options"
        :min-length="0"
        mobile-mode="inline"
        placeholder="始终在输入框下方展示"
        aria-label="内联列表面板"
      />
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
</style>
