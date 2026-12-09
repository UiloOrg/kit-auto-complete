<script setup lang="ts">
import { ref } from 'vue';

import { UAutoComplete, type AutoCompleteOption } from '@uilo/kit-auto-complete';

const remoteQuery = ref('');
const pool: AutoCompleteOption[] = [
  { label: '北京', value: '北京' },
  { label: '上海', value: '上海' },
  { label: '广州', value: '广州' },
  { label: '杭州', value: '杭州' },
  { label: '成都', value: '成都' },
];

const wait = (ms: number): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, ms);
  });

const fetchSuggestions = async (keyword: string): Promise<AutoCompleteOption[]> => {
  await wait(400);
  const lower = keyword.toLowerCase();
  return pool.filter(
    (option) =>
      option.label.toLowerCase().includes(lower) || option.value.toLowerCase().includes(lower),
  );
};
</script>

<template>
  <div class="demo">
    <UAutoComplete
      id="remote-city"
      v-model="remoteQuery"
      :fetch-suggestions="fetchSuggestions"
      :debounce="300"
      :min-length="1"
      placeholder="输入后请求远程建议"
      loading-text="正在请求建议…"
      aria-label="远程联想"
    />
    <p class="demo-value">当前值：{{ remoteQuery || '—' }}</p>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-2);
  max-width: var(--uilo-size-420);
}

.demo-value {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
