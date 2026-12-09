<script setup lang="ts">
import { UAutoComplete, type AutoCompleteOption } from '@uilo/kit-auto-complete';

const cityOptions: AutoCompleteOption[] = [
  { label: 'Beijing', value: 'beijing' },
  { label: 'Shanghai', value: 'shanghai' },
  { label: 'Guangzhou', value: 'guangzhou' },
  { label: 'Hangzhou', value: 'hangzhou' },
];
const frameworkOptions: AutoCompleteOption[] = [
  { label: 'Vue', value: 'Vue' },
  { label: 'vue-router', value: 'vue-router' },
  { label: 'Vite', value: 'Vite' },
  { label: 'React', value: 'React' },
];
const filterByValue = (query: string, option: AutoCompleteOption): boolean =>
  option.value.startsWith(query);
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Disable filtering</h3>
      <UAutoComplete
        :options="cityOptions"
        :filter-option="false"
        placeholder="All options stay visible"
        aria-label="Disable filtering"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Custom filtering</h3>
      <UAutoComplete
        :options="cityOptions"
        :filter-option="filterByValue"
        placeholder="Match the value prefix only"
        aria-label="Custom filtering"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Case sensitive</h3>
      <UAutoComplete
        :options="frameworkOptions"
        case-sensitive
        placeholder="Type V to match uppercase only"
        aria-label="Case sensitive"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Minimum length and limit</h3>
      <UAutoComplete
        :options="cityOptions"
        :min-length="2"
        :max-suggestions="2"
        placeholder="At least two characters, two results"
        aria-label="Minimum length and limit"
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
