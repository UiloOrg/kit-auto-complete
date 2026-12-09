<script setup lang="ts">
import { ref } from 'vue';

import { UAutoComplete, type AutoCompleteOption } from '@uilo/kit-auto-complete';

const focusCity = ref('');
const unmatchedCity = ref('');
const highlightCity = ref('');
const loopCity = ref('');
const options: AutoCompleteOption[] = [
  { label: 'Beijing', value: 'Beijing' },
  { label: 'Shanghai', value: 'Shanghai' },
  { label: 'Guangzhou', value: 'Guangzhou' },
  { label: 'Hangzhou', value: 'Hangzhou' },
  { label: 'Chengdu', value: 'Chengdu' },
];
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Open on focus</h3>
      <UAutoComplete
        id="auto-focus"
        v-model="focusCity"
        :options="options"
        trigger-on-focus
        placeholder="Focus to open"
        aria-label="Open on focus"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Highlight first item</h3>
      <UAutoComplete
        id="auto-highlight"
        v-model="highlightCity"
        :options="options"
        highlight-first-item
        placeholder="First item is highlighted"
        aria-label="Highlight first item"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Select first match on Enter</h3>
      <UAutoComplete
        id="auto-unmatched"
        v-model="unmatchedCity"
        :options="options"
        select-when-unmatched
        placeholder="Enter selects the first match"
        aria-label="Select first match"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Disable looping navigation</h3>
      <UAutoComplete
        id="auto-loop"
        v-model="loopCity"
        :options="options"
        :loop-navigation="false"
        placeholder="Stops at the last item"
        aria-label="Disable looping"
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
