<script setup lang="ts">
import { h } from 'vue';

import { UAutoComplete, type AutoCompleteOption } from '@uilo/kit-auto-complete';

const options: AutoCompleteOption[] = [
  { label: '北京', value: '北京' },
  { label: '上海', value: '上海' },
  { label: '广州', value: '广州' },
];
const subComponents = {
  input: {
    props: { maxlength: 20 },
    slots: { prefix: () => h('span', '配置前缀') },
  },
};
</script>

<template>
  <div class="demo">
    <UAutoComplete
      :options="options"
      :sub-components="subComponents"
      placeholder="subComponents 配置"
      aria-label="内部组件"
    >
      <template #sub-component-input-suffix>模板后缀</template>
    </UAutoComplete>
  </div>
</template>

<style scoped>
.demo {
  max-width: var(--uilo-size-420);
}
</style>
