<script setup lang="ts">
import { ref } from 'vue';

import { UAutoComplete, type AutoCompleteOption } from '@uilo/kit-auto-complete';

const options: AutoCompleteOption[] = [
  { label: 'Beijing', value: 'Beijing' },
  { label: 'Shanghai', value: 'Shanghai' },
  { label: 'Guangzhou', value: 'Guangzhou' },
  { label: 'Hangzhou', value: 'Hangzhou' },
  { label: 'Chengdu', value: 'Chengdu' },
];
const loading = ref(false);
</script>

<template>
  <div class="demo">
    <UAutoComplete :options="options" model-value="Beijing" disabled aria-label="Disabled" />
    <UAutoComplete :options="options" model-value="Shanghai" read-only aria-label="Read only" />
    <button type="button" class="demo-button" @click="loading = !loading">
      {{ loading ? 'Stop loading' : 'Start loading' }}
    </button>
    <UAutoComplete
      :options="options"
      :loading="loading"
      :min-length="0"
      placeholder="Focus to view loading"
      aria-label="Loading"
    />
    <UAutoComplete
      id="auto-hide-loading"
      :options="options"
      :loading="true"
      hide-loading
      :min-length="0"
      placeholder="Keep suggestions while loading"
      aria-label="Hide loading text"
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
