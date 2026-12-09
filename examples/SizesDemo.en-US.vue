<script setup lang="ts">
import { UAutoComplete, type AutoCompleteOption } from '@uilo/kit-auto-complete';

const options: AutoCompleteOption[] = [
  { label: 'Beijing', value: 'Beijing' },
  { label: 'Shanghai', value: 'Shanghai' },
  { label: 'Guangzhou', value: 'Guangzhou' },
];
</script>

<template>
  <div class="demo">
    <UAutoComplete :options="options" size="sm" placeholder="Small" aria-label="Small" />
    <UAutoComplete :options="options" size="md" placeholder="Medium" aria-label="Medium" />
    <UAutoComplete :options="options" size="lg" placeholder="Large" aria-label="Large" />
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-3);
  max-width: var(--uilo-size-420);
}
</style>
