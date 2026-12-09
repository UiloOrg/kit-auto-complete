<script setup lang="ts">
import { ref } from 'vue';

import { UAutoComplete, type AutoCompleteOption } from '@uilo/kit-auto-complete';

const value = ref('');
const log = ref<string[]>([]);
const options: AutoCompleteOption[] = [
  { label: 'Beijing', value: 'Beijing' },
  { label: 'Shanghai', value: 'Shanghai' },
  { label: 'Guangzhou', value: 'Guangzhou' },
];

const record = (name: string, detail: string): void => {
  log.value = [`${name}: ${detail}`, ...log.value].slice(0, 5);
};
</script>

<template>
  <div class="demo">
    <UAutoComplete
      v-model="value"
      :options="options"
      placeholder="Type to trigger events"
      clearable
      aria-label="Events"
      @update:model-value="record('update', $event)"
      @search="record('search', $event)"
      @change="record('change', $event)"
      @select="record('select', $event.label)"
      @focus="record('focus', '')"
      @blur="record('blur', '')"
    />
    <p class="demo-value">Current value: {{ value || '—' }}</p>
    <ul class="demo-log">
      <li v-for="item in log" :key="item">{{ item }}</li>
    </ul>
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
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-13);
}

.demo-log {
  display: grid;
  gap: var(--uilo-space-1);
  margin: 0;
  padding-left: var(--uilo-space-4);
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
