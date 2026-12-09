<script setup lang="ts">
import { ref } from 'vue';

import { UAutoComplete, type AutoCompleteOption } from '@uilo/kit-auto-complete';

const city = ref('');
const changed = ref('');
const options: AutoCompleteOption[] = [
  { label: 'Beijing', value: 'Beijing' },
  { label: 'Shanghai', value: 'Shanghai' },
  { label: 'Guangzhou', value: 'Guangzhou' },
  { label: 'Shenzhen (unavailable)', value: 'Shenzhen', disabled: true },
];
</script>

<template>
  <div class="demo">
    <label id="basic-city-label" class="demo-label">City</label>
    <UAutoComplete
      v-model="city"
      :options="options"
      name="city"
      placeholder="Type a city"
      clearable
      aria-labelledby="basic-city-label"
      aria-describedby="basic-city-hint"
      @change="changed = $event"
    />
    <p id="basic-city-hint" class="demo-hint">Pick a suggestion or type a city name.</p>
    <p class="demo-value">Current value: {{ city || '—' }}</p>
    <p class="demo-hint">Last change: {{ changed || '—' }}</p>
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

.demo-label {
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.demo-hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
