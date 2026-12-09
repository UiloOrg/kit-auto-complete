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
    <section class="demo-item">
      <h3 class="demo-item__title">Auto</h3>
      <UAutoComplete
        :options="options"
        :min-length="0"
        mobile-mode="auto"
        placeholder="Follow the input capability"
        aria-label="Auto panel"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Popover</h3>
      <UAutoComplete
        :options="options"
        :min-length="0"
        mobile-mode="popover"
        placeholder="Always use a popover"
        aria-label="Popover panel"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Inline list</h3>
      <UAutoComplete
        :options="options"
        :min-length="0"
        mobile-mode="inline"
        placeholder="Always render below the field"
        aria-label="Inline list panel"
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
