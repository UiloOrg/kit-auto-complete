<script setup lang="ts">
import { UAutoComplete, type AutoCompleteOption } from '@uilo/kit-auto-complete';

const cityOptions: AutoCompleteOption[] = [
  { label: '北京', value: 'beijing' },
  { label: '上海', value: 'shanghai' },
  { label: '广州', value: 'guangzhou' },
  { label: '杭州', value: 'hangzhou' },
];
const frameworkOptions: AutoCompleteOption[] = [
  { label: 'Vue', value: 'Vue' },
  { label: 'vue-router', value: 'vue-router' },
  { label: 'Vite', value: 'Vite' },
  { label: 'React', value: 'React' },
];
const filterByValue = (query: string, option: AutoCompleteOption): boolean =>
  option.value.startsWith(query);
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">关闭过滤</h3>
      <UAutoComplete
        :options="cityOptions"
        :filter-option="false"
        placeholder="输入仍展示全部选项"
        aria-label="关闭过滤"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">自定义过滤</h3>
      <UAutoComplete
        :options="cityOptions"
        :filter-option="filterByValue"
        placeholder="仅按 value 前缀匹配"
        aria-label="自定义过滤"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">区分大小写</h3>
      <UAutoComplete
        :options="frameworkOptions"
        case-sensitive
        placeholder="输入 V 只匹配大写开头"
        aria-label="区分大小写"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">最短长度与数量上限</h3>
      <UAutoComplete
        :options="cityOptions"
        :min-length="2"
        :max-suggestions="2"
        placeholder="至少两个字符，最多两条"
        aria-label="最短长度与上限"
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
