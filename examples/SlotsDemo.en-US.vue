<script setup lang="ts">
import { UIcon } from '@uilo/kit-icon';

import { UAutoComplete, type AutoCompleteOption } from '@uilo/kit-auto-complete';

const options: AutoCompleteOption[] = [
  { label: 'Beijing', value: 'beijing' },
  { label: 'Shanghai', value: 'shanghai' },
  { label: 'Guangzhou', value: 'guangzhou' },
];
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Field and option</h3>
      <UAutoComplete :options="options" placeholder="Search cities" aria-label="Slot demo">
        <template #prepend>Find</template>
        <template #prefix><UIcon name="search" size="sm" /></template>
        <template #suffix>Cities</template>
        <template #append>GO</template>
        <template #option="{ option }">
          <span class="demo-option-label">{{ option.label }}</span>
          <span class="demo-option-value">{{ option.value }}</span>
        </template>
      </UAutoComplete>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Empty and loading</h3>
      <UAutoComplete
        :options="[]"
        :min-length="0"
        placeholder="Type to see the empty state"
        empty-text="No matching option"
        aria-label="Empty slot"
      >
        <template #empty>Try another keyword</template>
      </UAutoComplete>
      <UAutoComplete
        :options="options"
        :loading="true"
        :min-length="0"
        placeholder="Type to see the loading state"
        aria-label="Loading slot"
      >
        <template #loading>Loading suggestions…</template>
      </UAutoComplete>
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

.demo-option-label {
  flex: 1;
  min-width: 0;
}

.demo-option-value {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
