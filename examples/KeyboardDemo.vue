<script setup lang="ts">
import { ref } from 'vue';

import { UAutoComplete, type AutoCompleteOption } from '@uilo/kit-auto-complete';

const focusCity = ref('');
const unmatchedCity = ref('');
const highlightCity = ref('');
const loopCity = ref('');
const options: AutoCompleteOption[] = [
  { label: '北京', value: '北京' },
  { label: '上海', value: '上海' },
  { label: '广州', value: '广州' },
  { label: '杭州', value: '杭州' },
  { label: '成都', value: '成都' },
];
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">聚焦即展开</h3>
      <UAutoComplete
        id="auto-focus"
        v-model="focusCity"
        :options="options"
        trigger-on-focus
        placeholder="聚焦即展开"
        aria-label="聚焦即展开"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">默认高亮首项</h3>
      <UAutoComplete
        id="auto-highlight"
        v-model="highlightCity"
        :options="options"
        highlight-first-item
        placeholder="打开即高亮第一项"
        aria-label="默认高亮第一项"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">无高亮回车选中</h3>
      <UAutoComplete
        id="auto-unmatched"
        v-model="unmatchedCity"
        :options="options"
        select-when-unmatched
        placeholder="回车选中第一条匹配项"
        aria-label="回车选中匹配项"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">关闭循环导航</h3>
      <UAutoComplete
        id="auto-loop"
        v-model="loopCity"
        :options="options"
        :loop-navigation="false"
        placeholder="到末尾不再回到首项"
        aria-label="关闭循环导航"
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
