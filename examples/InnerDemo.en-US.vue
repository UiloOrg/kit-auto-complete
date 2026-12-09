<script setup lang="ts">
import { h } from 'vue';

import { UAutoComplete, type AutoCompleteOption } from '@uilo/kit-auto-complete';

const options: AutoCompleteOption[] = [
  { label: 'Beijing', value: 'Beijing' },
  { label: 'Shanghai', value: 'Shanghai' },
  { label: 'Guangzhou', value: 'Guangzhou' },
];
const subComponents = {
  input: {
    props: { maxlength: 20 },
    slots: { prefix: () => h('span', 'Config prefix') },
  },
};
</script>

<template>
  <div class="demo">
    <UAutoComplete
      :options="options"
      :sub-components="subComponents"
      placeholder="subComponents config"
      aria-label="Internal components"
    >
      <template #sub-component-input-suffix>Template suffix</template>
    </UAutoComplete>
  </div>
</template>

<style scoped>
.demo {
  max-width: var(--uilo-size-420);
}
</style>
