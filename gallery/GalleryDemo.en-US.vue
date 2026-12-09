<script setup lang="ts">
import { ref } from 'vue';

import { UAutoComplete } from '@uilo/kit-auto-complete';

const value = ref('Vue');
const options = [
  { label: 'Vue', value: 'Vue' },
  { label: 'React', value: 'React' },
  { label: 'Svelte', value: 'Svelte' },
];
</script>

<template>
  <div class="gallery-demo">
    <div class="wide">
      <UAutoComplete v-model="value" :options="options" clearable aria-label="Framework" />
    </div>
  </div>
</template>

<style scoped>
.gallery-demo {
  box-sizing: border-box;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: var(--uilo-space-2);
  width: calc(180 * var(--uilo-unit));
  padding: var(--uilo-space-3);
  border-radius: var(--uilo-radius-lg);
  background: var(--uilo-color-bg-surface);
  box-shadow: var(--uilo-shadow-sm);
}

.gallery-demo > * {
  flex-shrink: 0;
}

.wide {
  width: 100%;
}
</style>
