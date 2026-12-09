<script setup lang="ts">
import { UAutoComplete, type AutoCompleteOption } from '@uilo/kit-auto-complete';

const options: AutoCompleteOption[] = [
  { label: '北京', value: '北京' },
  { label: '上海', value: '上海' },
  { label: '广州', value: '广州' },
];
</script>

<template>
  <div class="demo">
    <UAutoComplete :options="options" size="sm" placeholder="小尺寸" aria-label="小尺寸" />
    <UAutoComplete :options="options" size="md" placeholder="中尺寸" aria-label="中尺寸" />
    <UAutoComplete :options="options" size="lg" placeholder="大尺寸" aria-label="大尺寸" />
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-3);
  max-width: var(--uilo-size-420);
}
</style>
