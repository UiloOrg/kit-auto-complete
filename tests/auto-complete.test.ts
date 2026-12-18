import { mount } from '@vue/test-utils';
import { h, nextTick } from 'vue';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { UAutoComplete as UAutoCompleteFromIndex } from '../src';
import UAutoComplete from '../src/UAutoComplete.vue';

import type { AutoCompleteOption } from '../src/UAutoComplete.vue';

const options: AutoCompleteOption[] = [
  { label: '北京', value: '北京' },
  { label: '上海', value: '上海' },
  { label: '广州', value: '广州' },
  { label: '杭州', value: '杭州' },
  { label: '深圳', value: '深圳', disabled: true },
];

const matchCity = (query: string): AutoCompleteOption[] =>
  options.filter((option) => option.label.includes(query));

let wrapper: ReturnType<typeof mount> | null = null;

const mountAuto = (
  props: Record<string, unknown> = {},
  options_: Parameters<typeof mount>[1] = {},
): ReturnType<typeof mount> =>
  mount(UAutoComplete, {
    props: { options, ...props },
    attachTo: document.body,
    ...options_,
  });

const optionElements = (): HTMLElement[] => [
  ...document.querySelectorAll<HTMLElement>('.u-auto-complete__option'),
];

const waitForPanel = async (): Promise<void> => {
  await vi.waitFor(() => expect(document.querySelector('.u-auto-complete__list')).not.toBeNull());
};

const waitForPanelGone = async (): Promise<void> => {
  await vi.waitFor(() => expect(document.querySelector('.u-auto-complete__list')).toBeNull());
};

afterEach(() => {
  wrapper?.unmount();
  wrapper = null;
  vi.restoreAllMocks();
  document.documentElement.removeAttribute('data-uilo-touch');
  document.body.innerHTML = '';
});

describe('UAutoComplete', () => {
  it('输入关键词过滤本地选项并触发 update/search', async () => {
    wrapper = mountAuto();
    const input = wrapper.find('input');
    await input.setValue('北');
    await waitForPanel();

    expect(optionElements()).toHaveLength(1);
    expect(optionElements()[0]?.textContent).toContain('北京');
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['北']);
    expect(wrapper.emitted('search')?.at(-1)).toEqual(['北']);
    expect(input.attributes('role')).toBe('combobox');
    expect(input.attributes('aria-expanded')).toBe('true');
    expect(input.attributes('aria-autocomplete')).toBe('list');
    expect(input.attributes('aria-controls')).toBeTruthy();
  });

  it('限制建议数量并遵守最短输入长度', async () => {
    const many: AutoCompleteOption[] = [
      { label: 'aa', value: 'aa' },
      { label: 'ab', value: 'ab' },
      { label: 'ac', value: 'ac' },
      { label: 'ad', value: 'ad' },
    ];
    wrapper = mountAuto({ options: many, maxSuggestions: 2, minLength: 2 });
    const input = wrapper.find('input');

    await input.setValue('a');
    expect(optionElements()).toHaveLength(0);

    await input.setValue('a');
    await input.setValue('aa');
    await waitForPanel();
    expect(optionElements()).toHaveLength(1);

    wrapper.unmount();
    wrapper = mountAuto({ options: many, maxSuggestions: 2, minLength: 1 });
    await wrapper.find('input').setValue('a');
    await waitForPanel();
    expect(optionElements()).toHaveLength(2);
  });

  it('键盘上下移动、aria-activedescendant 与 Enter 选择', async () => {
    wrapper = mountAuto();
    const input = wrapper.find('input');
    await input.setValue('州');
    await waitForPanel();
    expect(optionElements()).toHaveLength(2);

    await input.trigger('keydown', { key: 'ArrowDown' });
    const activeId = input.attributes('aria-activedescendant');
    expect(activeId).toBeTruthy();
    expect(document.getElementById(activeId ?? '')?.classList.contains('is-active')).toBe(true);

    await input.trigger('keydown', { key: 'Enter' });
    expect(wrapper.emitted('select')?.[0]?.[0]).toMatchObject({ value: '广州' });
    expect(wrapper.emitted('change')?.at(-1)).toEqual(['广州']);
    expect(input.element.value).toBe('广州');
    await waitForPanelGone();
  });

  it('Esc 关闭面板，Tab 也会关闭', async () => {
    wrapper = mountAuto();
    const input = wrapper.find('input');
    await input.setValue('上');
    await waitForPanel();
    await input.trigger('keydown', { key: 'Escape' });
    await waitForPanelGone();
    expect(input.attributes('aria-expanded')).toBe('false');

    await input.setValue('广');
    await waitForPanel();
    await input.trigger('keydown', { key: 'Tab' });
    await waitForPanelGone();
  });

  it('远程联想按 debounce=0 立即请求并渲染结果', async () => {
    const fetchSuggestions = vi.fn((query: string) => Promise.resolve(matchCity(query)));
    wrapper = mountAuto({ fetchSuggestions, debounce: 0 });
    const input = wrapper.find('input');
    await input.setValue('广');
    await vi.waitFor(() => expect(fetchSuggestions).toHaveBeenCalledWith('广'));
    await waitForPanel();
    expect(optionElements()).toHaveLength(1);
    expect(optionElements()[0]?.textContent).toContain('广州');
  });

  it('受控 loading 与空态展示文案', async () => {
    wrapper = mountAuto({ loading: true });
    await wrapper.find('input').trigger('focus');
    await vi.waitFor(() =>
      expect(document.querySelector('.u-auto-complete__status')?.textContent).toContain('加载中'),
    );

    wrapper.unmount();
    wrapper = mountAuto({ emptyText: '没有匹配项' });
    await wrapper.find('input').setValue('火星');
    await waitForPanel();
    expect(document.querySelector('.u-auto-complete__status')?.textContent).toContain('没有匹配项');
  });

  it('allowFreeInput=false 时失焦回退到上次提交值', async () => {
    wrapper = mountAuto({ modelValue: '北京', allowFreeInput: false });
    const input = wrapper.find('input');
    await input.setValue('火星');
    await input.trigger('keydown', { key: 'Escape' });
    await input.trigger('change');

    await vi.waitFor(() => expect(input.element.value).toBe('北京'));
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['北京']);
  });

  it('disabled 与 readOnly 不打开面板', async () => {
    wrapper = mountAuto({ disabled: true, modelValue: '北京' });
    const disabledInput = wrapper.find('input');
    expect(disabledInput.attributes('disabled')).toBeDefined();
    await disabledInput.trigger('focus');
    expect(optionElements()).toHaveLength(0);

    wrapper.unmount();
    wrapper = mountAuto({ readOnly: true, modelValue: '北京' });
    const readOnlyInput = wrapper.find('input');
    expect(readOnlyInput.attributes('readonly')).toBeDefined();
    await readOnlyInput.trigger('focus');
    expect(optionElements()).toHaveLength(0);
  });

  it('写入 aria-label、描述、必填与原生属性', () => {
    wrapper = mountAuto({
      id: 'city-input',
      name: 'city',
      ariaLabel: '城市',
      ariaLabelledby: 'city-label',
      ariaDescribedby: 'city-help',
    });
    const input = wrapper.find('input');
    expect(input.attributes('id')).toBe('city-input');
    expect(input.attributes('name')).toBe('city');
    expect(input.attributes('aria-label')).toBe('城市');
    expect(input.attributes('aria-labelledby')).toBe('city-label');
    expect(input.attributes('aria-describedby')).toBe('city-help');
    expect(input.attributes('aria-haspopup')).toBe('listbox');
  });

  it('triggerOnFocus 聚焦即展开全部建议', async () => {
    wrapper = mountAuto({ triggerOnFocus: true });
    await wrapper.find('input').trigger('focus');
    await waitForPanel();
    expect(optionElements()).toHaveLength(options.length);
  });

  it('highlightFirstItem 默认高亮首项，loopNavigation=false 不循环', async () => {
    wrapper = mountAuto({ highlightFirstItem: true });
    const input = wrapper.find('input');
    await input.setValue('州');
    await waitForPanel();
    let activeId = input.attributes('aria-activedescendant');
    expect(document.getElementById(activeId ?? '')?.textContent).toContain('广州');

    await input.trigger('keydown', { key: 'ArrowDown' });
    activeId = input.attributes('aria-activedescendant');
    expect(document.getElementById(activeId ?? '')?.textContent).toContain('杭州');

    wrapper.unmount();
    wrapper = mountAuto({ highlightFirstItem: true, loopNavigation: false });
    const loopless = wrapper.find('input');
    await loopless.setValue('州');
    await waitForPanel();
    await loopless.trigger('keydown', { key: 'ArrowDown' });
    await loopless.trigger('keydown', { key: 'ArrowDown' });
    const lastId = loopless.attributes('aria-activedescendant');
    expect(document.getElementById(lastId ?? '')?.textContent).toContain('杭州');
  });

  it('selectWhenUnmatched 回车选择第一条匹配建议', async () => {
    wrapper = mountAuto({ selectWhenUnmatched: true });
    const input = wrapper.find('input');
    await input.setValue('北');
    await waitForPanel();
    await input.trigger('keydown', { key: 'Enter' });
    expect(wrapper.emitted('select')?.[0]?.[0]).toMatchObject({ value: '北京' });
    expect(input.element.value).toBe('北京');
  });

  it('hideLoading 隐藏加载文案但保留面板', async () => {
    wrapper = mountAuto({ loading: true, hideLoading: true });
    await wrapper.find('input').trigger('focus');
    await waitForPanel();
    expect(document.querySelector('.u-auto-complete__status')).toBeNull();
    expect(document.querySelector('.u-auto-complete__list')?.getAttribute('aria-busy')).toBe(
      'true',
    );
  });

  it('clearable 清空按钮可用', async () => {
    wrapper = mountAuto({ clearable: true, modelValue: '北京' });
    await wrapper.find('.u-input__clear').trigger('click');
    expect(wrapper.find('input').element.value).toBe('');
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['']);
  });

  it('触屏使用输入框下方内联列表，单一输入框可直接编辑', async () => {
    document.documentElement.setAttribute('data-uilo-touch', '');
    wrapper = mountAuto();
    const field = wrapper.find('.u-auto-complete');
    const input = wrapper.find('input');
    expect(input.attributes('readonly')).toBeUndefined();

    await input.setValue('北');
    await vi.waitFor(() =>
      expect(document.querySelector('.u-auto-complete__inline')).not.toBeNull(),
    );
    expect(document.querySelector('.u-drawer')).toBeNull();
    expect(document.querySelectorAll('input')).toHaveLength(1);
    expect(field.element.contains(document.querySelector('.u-auto-complete__inline'))).toBe(true);

    optionElements()[0]?.click();
    await vi.waitFor(() => expect(document.querySelector('.u-auto-complete__inline')).toBeNull());
    expect(wrapper.find('input').element.value).toBe('北京');
  });

  it('subComponents 透传输入框 props/events，模板插槽优先于配置槽', async () => {
    const onFocus = vi.fn();
    wrapper = mountAuto(
      {
        subComponents: {
          input: {
            props: { maxlength: 10 },
            events: { focus: onFocus },
            slots: { prefix: () => h('span', { class: 'config-prefix' }, 'config') },
          },
        },
      },
      {
        slots: {
          prefix: () => h('span', { class: 'outer-prefix' }, 'outer'),
          'sub-component-input-suffix': () => h('span', { class: 'template-suffix' }, 'suffix'),
        },
      },
    );

    expect(document.querySelector('.outer-prefix')).not.toBeNull();
    expect(document.querySelector('.config-prefix')).toBeNull();
    expect(document.querySelector('.template-suffix')).not.toBeNull();

    const input = wrapper.find('input');
    expect(input.attributes('maxlength')).toBe('10');
    await input.trigger('focus');
    expect(onFocus).toHaveBeenCalled();
  });

  it('自定义 option 插槽与暴露实例可用', async () => {
    wrapper = mountAuto(
      {},
      {
        slots: {
          option: ({ option }: { option: AutoCompleteOption }) =>
            h('span', { class: 'custom-option' }, option.label),
        },
      },
    );
    await wrapper.find('input').setValue('北');
    await waitForPanel();
    expect(document.querySelector('.custom-option')?.textContent).toContain('北京');

    const exposed = wrapper.vm as unknown as {
      root: HTMLElement | null;
      subComponents: { input: { focus: () => void } | null };
      focus: () => void;
    };
    expect(exposed.root).toBe(wrapper.find('.u-auto-complete').element);
    expect(exposed.subComponents.input).toBeTruthy();
    exposed.focus();
    await vi.waitFor(() => expect(document.activeElement).toBe(wrapper?.find('input').element));
  });

  it('filterOption=false 关闭本地过滤', async () => {
    wrapper = mountAuto({ filterOption: false });
    await wrapper.find('input').setValue('北');
    await waitForPanel();
    expect(optionElements()).toHaveLength(options.length);
  });

  it('filterOption 函数自定义匹配', async () => {
    const byValue: AutoCompleteOption[] = [
      { label: '北京', value: 'bj' },
      { label: '上海', value: 'sh' },
    ];
    wrapper = mountAuto({
      options: byValue,
      filterOption: (query: string, option: AutoCompleteOption) => option.value.startsWith(query),
    });
    await wrapper.find('input').setValue('b');
    await waitForPanel();
    expect(optionElements()).toHaveLength(1);
    expect(optionElements()[0]?.textContent).toContain('北京');
  });

  it('caseSensitive 区分大小写', async () => {
    const cases: AutoCompleteOption[] = [
      { label: 'Vue', value: 'Vue' },
      { label: 'vue', value: 'vue' },
    ];
    wrapper = mountAuto({ options: cases, caseSensitive: true, maxSuggestions: 0 });
    const input = wrapper.find('input');

    await input.setValue('v');
    await waitForPanel();
    expect(optionElements()).toHaveLength(1);
    expect(optionElements()[0]?.textContent).toContain('vue');

    await input.setValue('V');
    await vi.waitFor(() => expect(optionElements()[0]?.textContent).toContain('Vue'));
  });

  it('触发 focus/blur 事件并暴露 blur 方法', async () => {
    wrapper = mountAuto();
    const input = wrapper.find('input');
    await input.trigger('focus');
    expect(wrapper.emitted('focus')).toHaveLength(1);
    await input.trigger('blur');
    expect(wrapper.emitted('blur')).toHaveLength(1);

    const exposed = wrapper.vm as unknown as { blur: () => void };
    input.element.focus();
    exposed.blur();
    expect(document.activeElement).not.toBe(input.element);
  });

  it('禁用建议不响应悬停激活', async () => {
    wrapper = mountAuto();
    const input = wrapper.find('input');
    await input.setValue('深');
    await waitForPanel();
    const disabled = document.querySelector<HTMLElement>('.u-auto-complete__option.is-disabled');
    expect(disabled).not.toBeNull();
    disabled!.dispatchEvent(new MouseEvent('mousemove', { bubbles: true }));
    await nextTick();
    expect(disabled!.classList.contains('is-active')).toBe(false);
    expect(input.attributes('aria-activedescendant')).toBeUndefined();

    await input.setValue('州');
    await waitForPanel();
    const enabled = document.querySelector<HTMLElement>('.u-auto-complete__option');
    expect(enabled).not.toBeNull();
    enabled!.dispatchEvent(new MouseEvent('mousemove', { bubbles: true }));
    await nextTick();
    expect(enabled!.classList.contains('is-active')).toBe(true);
    expect(input.attributes('aria-activedescendant')).toBeTruthy();
  });

  it('远程联想失败时清空结果且 debounce>0 延迟请求', async () => {
    const failing = vi.fn(() => Promise.reject(new Error('failed')));
    wrapper = mountAuto({ fetchSuggestions: failing, debounce: 0 });
    await wrapper.find('input').setValue('北');
    await vi.waitFor(() => expect(failing).toHaveBeenCalledWith('北'));
    await vi.waitFor(() =>
      expect(
        document.querySelector('.u-auto-complete__list')?.getAttribute('aria-busy'),
      ).toBeNull(),
    );
    expect(optionElements()).toHaveLength(0);

    wrapper.unmount();
    const debounced = vi.fn((query: string) => Promise.resolve(matchCity(query)));
    wrapper = mountAuto({ fetchSuggestions: debounced, debounce: 20 });
    await wrapper.find('input').setValue('广');
    await vi.waitFor(() => expect(debounced).toHaveBeenCalledWith('广'));
    await vi.waitFor(() => expect(optionElements()[0]?.textContent).toContain('广州'));
  });

  it('远程联想点击触发加载且已有结果时不重复请求', async () => {
    const fetchSuggestions = vi.fn((query: string) => Promise.resolve(matchCity(query)));
    wrapper = mountAuto({ fetchSuggestions, modelValue: '北', debounce: 0 });
    await wrapper.find('.u-auto-complete').trigger('click');
    await vi.waitFor(() => expect(fetchSuggestions).toHaveBeenCalledWith('北'));
    await vi.waitFor(() => expect(optionElements()).toHaveLength(1));
    await wrapper.find('.u-auto-complete').trigger('click');
    expect(fetchSuggestions).toHaveBeenCalledTimes(1);
  });

  it('远程联想输入清空到最短长度以下会取消请求并关闭面板', async () => {
    let resolveFetch: (value: AutoCompleteOption[]) => void = () => undefined;
    const pending = vi.fn(
      () =>
        new Promise<AutoCompleteOption[]>((resolve) => {
          resolveFetch = resolve;
        }),
    );
    wrapper = mountAuto({ fetchSuggestions: pending, debounce: 0 });
    const input = wrapper.find('input');
    await input.setValue('北');
    await vi.waitFor(() => expect(pending).toHaveBeenCalledWith('北'));
    await input.setValue('');
    await vi.waitFor(() => expect(input.attributes('aria-expanded')).toBe('false'));
    resolveFetch([]);
    await nextTick();
  });

  it('Home 与 End 在打开面板时定位首尾项，关闭时忽略', async () => {
    wrapper = mountAuto();
    const input = wrapper.find('input');
    await input.trigger('keydown', { key: 'Home' });
    expect(input.attributes('aria-activedescendant')).toBeUndefined();

    await input.setValue('州');
    await waitForPanel();
    await input.trigger('keydown', { key: 'End' });
    let activeId = input.attributes('aria-activedescendant');
    expect(document.getElementById(activeId ?? '')?.textContent).toContain('杭州');
    await input.trigger('keydown', { key: 'Home' });
    activeId = input.attributes('aria-activedescendant');
    expect(document.getElementById(activeId ?? '')?.textContent).toContain('广州');
  });

  it('allowFreeInput=false 时失焦匹配到选项会更新提交值', async () => {
    wrapper = mountAuto({ modelValue: '北京', allowFreeInput: false });
    const input = wrapper.find('input');
    await input.setValue('上海');
    await input.trigger('keydown', { key: 'Escape' });
    await waitForPanelGone();
    await input.trigger('change');
    expect(wrapper.emitted('change')?.at(-1)).toEqual(['上海']);
    expect(input.element.value).toBe('上海');
  });

  it('面板关闭时回车打开面板，打开无高亮项时回车提交自由输入', async () => {
    wrapper = mountAuto({ modelValue: '北京' });
    const input = wrapper.find('input');
    await input.trigger('keydown', { key: 'Enter' });
    await waitForPanel();
    expect(input.attributes('aria-expanded')).toBe('true');

    await input.trigger('keydown', { key: 'Enter' });
    await waitForPanelGone();
    expect(wrapper.emitted('change')?.at(-1)).toEqual(['北京']);
  });

  it('外部 modelValue 变化同步输入与提交值', async () => {
    wrapper = mountAuto({ modelValue: '北京' });
    const input = wrapper.find('input');
    await wrapper.setProps({ modelValue: '上海' });
    await vi.waitFor(() => expect(input.element.value).toBe('上海'));
  });

  it('聚焦后进入 loading 会打开面板', async () => {
    wrapper = mountAuto({ loading: false });
    const input = wrapper.find('input');
    await input.trigger('focus');
    expect(document.querySelector('.u-auto-complete__list')).toBeNull();
    await wrapper.setProps({ loading: true });
    await waitForPanel();
    expect(input.attributes('aria-expanded')).toBe('true');
  });

  it('包入口导出组件', () => {
    expect(UAutoCompleteFromIndex).toBe(UAutoComplete);
  });
});
