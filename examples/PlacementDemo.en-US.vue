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
      <h3 class="demo-item__title">Bottom (default)</h3>
      <UAutoComplete
        :options="options"
        placement="bottom"
        placeholder="Opens downward"
        aria-label="Bottom"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Top</h3>
      <UAutoComplete
        :options="options"
        placement="top"
        placeholder="Opens upward"
        aria-label="Top"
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
