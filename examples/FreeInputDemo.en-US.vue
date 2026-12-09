<script setup lang="ts">
import { ref } from 'vue';

import { UAutoComplete, type AutoCompleteOption } from '@uilo/kit-auto-complete';

const free = ref('');
const strict = ref('');
const options: AutoCompleteOption[] = [
  { label: 'Beijing', value: 'Beijing' },
  { label: 'Shanghai', value: 'Shanghai' },
  { label: 'Guangzhou', value: 'Guangzhou' },
];
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Free input</h3>
      <UAutoComplete
        v-model="free"
        :options="options"
        :allow-free-input="true"
        placeholder="Type anything"
        aria-label="Free input"
      />
      <p class="demo-value">Current value: {{ free || '—' }}</p>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Suggestions only</h3>
      <UAutoComplete
        v-model="strict"
        :options="options"
        :allow-free-input="false"
        placeholder="Falls back when unmatched"
        aria-label="Suggestions only"
      />
      <p class="demo-value">Current value: {{ strict || '—' }}</p>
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
