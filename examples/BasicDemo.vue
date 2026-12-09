<script setup lang="ts">
import { ref } from 'vue';

import { UAutoComplete, type AutoCompleteOption } from '@uilo/kit-auto-complete';

const city = ref('');
const changed = ref('');
const options: AutoCompleteOption[] = [
  { label: '北京', value: '北京' },
  { label: '上海', value: '上海' },
  { label: '广州', value: '广州' },
  { label: '深圳（暂不可选）', value: '深圳', disabled: true },
];
</script>

<template>
  <div class="demo">
    <label id="basic-city-label" class="demo-label">城市</label>
    <UAutoComplete
      v-model="city"
      :options="options"
      name="city"
      placeholder="输入城市名"
      clearable
      aria-labelledby="basic-city-label"
      aria-describedby="basic-city-hint"
      @change="changed = $event"
    />
    <p id="basic-city-hint" class="demo-hint">选择建议项或直接输入城市名称。</p>
    <p class="demo-value">当前值：{{ city || '—' }}</p>
    <p class="demo-hint">最近一次提交：{{ changed || '—' }}</p>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-2);
  max-width: var(--uilo-size-420);
}

.demo-value {
  margin: 0;
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-13);
}

.demo-label {
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.demo-hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
