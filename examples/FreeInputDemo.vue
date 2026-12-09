<script setup lang="ts">
import { ref } from 'vue';

import { UAutoComplete, type AutoCompleteOption } from '@uilo/kit-auto-complete';

const free = ref('');
const strict = ref('');
const options: AutoCompleteOption[] = [
  { label: '北京', value: '北京' },
  { label: '上海', value: '上海' },
  { label: '广州', value: '广州' },
];
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">允许自由输入</h3>
      <UAutoComplete
        v-model="free"
        :options="options"
        :allow-free-input="true"
        placeholder="可输入任意内容"
        aria-label="允许自由输入"
      />
      <p class="demo-value">当前值：{{ free || '—' }}</p>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">只接受建议项</h3>
      <UAutoComplete
        v-model="strict"
        :options="options"
        :allow-free-input="false"
        placeholder="未命中时失焦回退"
        aria-label="只接受建议项"
      />
      <p class="demo-value">当前值：{{ strict || '—' }}</p>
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

.demo-value {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
