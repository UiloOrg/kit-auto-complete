<script setup lang="ts">
import { ref } from 'vue';

import { UAutoComplete, type AutoCompleteOption } from '@uilo/kit-auto-complete';

const remoteQuery = ref('');
const pool: AutoCompleteOption[] = [
  { label: 'Beijing', value: 'Beijing' },
  { label: 'Shanghai', value: 'Shanghai' },
  { label: 'Guangzhou', value: 'Guangzhou' },
  { label: 'Hangzhou', value: 'Hangzhou' },
  { label: 'Chengdu', value: 'Chengdu' },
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
      placeholder="Type to fetch remote suggestions"
      loading-text="Loading suggestions…"
      aria-label="Remote suggestions"
    />
    <p class="demo-value">Current value: {{ remoteQuery || '—' }}</p>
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
