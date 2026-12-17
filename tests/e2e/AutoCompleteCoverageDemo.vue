<script setup lang="ts">
import { ref } from 'vue';

import {
  UAutoComplete,
  type AutoCompleteExpose,
  type AutoCompleteOption,
} from '@uilo/kit-auto-complete';

const options: AutoCompleteOption[] = [
  { label: '北京', value: '北京' },
  { label: '上海', value: '上海' },
  { label: '广州', value: '广州' },
  { label: '深圳', value: '深圳', disabled: true },
];

const exposeRef = ref<AutoCompleteExpose | null>(null);
const exposeValue = ref('');
const exposeInfo = ref('');

const readExpose = (): void => {
  const root = exposeRef.value?.root;
  const parts = exposeRef.value?.subComponents;
  exposeInfo.value = [
    root?.classList.contains('u-auto-complete') ? 'root' : 'none',
    parts?.input ? 'input' : 'none',
    parts?.popover ? 'popover' : 'none',
  ].join('|');
};

const focusExpose = (): void => {
  exposeRef.value?.focus();
};

const blurExpose = (): void => {
  exposeRef.value?.blur();
};

const clearExpose = (): void => {
  exposeRef.value?.clear();
};

const openExpose = (): void => {
  exposeRef.value?.open();
};

const closeExpose = (): void => {
  exposeRef.value?.close();
};

const externalValue = ref('北京');
const prefilledValue = ref('北');
const rejectValue = ref('');
const unmountValue = ref('');
const showUnmount = ref(true);

const wait = (ms: number): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, ms);
  });

const fetchDelayed = async (query: string): Promise<AutoCompleteOption[]> => {
  await wait(300);
  const keyword = query.trim().toLowerCase();
  return options.filter(
    (option) => !option.disabled && option.label.toLowerCase().includes(keyword),
  );
};

const fetchReject = async (): Promise<AutoCompleteOption[]> => {
  await wait(20);
  throw new Error('fetch failed');
};

const unmount = (): void => {
  showUnmount.value = false;
};
</script>

<template>
  <div class="lab">
    <section id="ac-expose" class="lab-item">
      <div class="lab-actions">
        <button id="ac-expose-read" class="lab-button" type="button" @click="readExpose">
          读取实例
        </button>
        <button id="ac-expose-focus" class="lab-button" type="button" @click="focusExpose">
          聚焦
        </button>
        <button id="ac-expose-blur" class="lab-button" type="button" @click="blurExpose">
          失焦
        </button>
        <button id="ac-expose-clear" class="lab-button" type="button" @click="clearExpose">
          清空
        </button>
        <button id="ac-expose-open" class="lab-button" type="button" @click="openExpose">
          打开
        </button>
        <button id="ac-expose-close" class="lab-button" type="button" @click="closeExpose">
          关闭
        </button>
      </div>
      <UAutoComplete
        ref="exposeRef"
        v-model="exposeValue"
        :options="options"
        placeholder="实例接口"
        aria-label="实例接口"
      />
      <p id="ac-expose-info" class="lab-info">{{ exposeInfo }}</p>
    </section>

    <section id="ac-external" class="lab-item">
      <div class="lab-actions">
        <button
          id="ac-set-external"
          class="lab-button"
          type="button"
          @click="externalValue = '成都'"
        >
          设置外部值
        </button>
      </div>
      <UAutoComplete
        v-model="externalValue"
        :options="options"
        placeholder="外部值"
        aria-label="外部值"
      />
      <p id="ac-external-value" class="lab-info">{{ externalValue }}</p>
    </section>

    <section id="ac-prefilled" class="lab-item">
      <UAutoComplete
        v-model="prefilledValue"
        :options="options"
        :fetch-suggestions="fetchDelayed"
        :debounce="0"
        placeholder="预填远程"
        aria-label="预填远程"
      />
    </section>

    <section id="ac-reject" class="lab-item">
      <UAutoComplete
        v-model="rejectValue"
        :options="[]"
        :fetch-suggestions="fetchReject"
        :debounce="0"
        empty-text="请求失败"
        placeholder="失败请求"
        aria-label="失败请求"
      />
    </section>

    <section id="ac-unmount" class="lab-item">
      <button id="ac-unmount-btn" class="lab-button" type="button" @click="unmount">卸载</button>
      <UAutoComplete
        v-if="showUnmount"
        v-model="unmountValue"
        :options="options"
        :fetch-suggestions="fetchDelayed"
        :debounce="1000"
        placeholder="卸载目标"
        aria-label="卸载目标"
      />
    </section>
  </div>
</template>

<style scoped>
.lab {
  display: grid;
  gap: var(--uilo-space-6);
  max-width: var(--uilo-size-420);
  padding: var(--uilo-space-4);
}

.lab-item {
  display: grid;
  gap: var(--uilo-space-2);
}

.lab-actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-2);
}

.lab-button {
  min-height: var(--uilo-control-height-sm);
  padding: 0 var(--uilo-space-3);
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-primary);
  cursor: pointer;
  font: inherit;
}

.lab-info {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
