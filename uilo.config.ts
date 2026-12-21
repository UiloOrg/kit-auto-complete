import { defineUiloConfig } from '@uilo/config/docs';
import { component } from '@uilo/config/rules';

export default defineUiloConfig({
  rules: component,
  docs: {
    package: {
      kind: 'component',
      name: 'UAutoComplete',
      slug: 'auto-complete',
      siteId: 'kit',
      sitePath: 'components/auto-complete',
      category: { 'zh-CN': '表单', 'en-US': 'Form' },
      since: '0.1.0',
      examplesOrder: [
        'BasicDemo',
        'SizesDemo',
        'StatesDemo',
        'FilterDemo',
        'FreeInputDemo',
        'KeyboardDemo',
        'RemoteDemo',
        'SlotsDemo',
        'EventsDemo',
        'InnerDemo',
        'PlacementDemo',
        'MobileModeDemo',
      ],
      readmeBanner: {
        light: './assets/uilo-kit-lockup.svg',
        dark: './assets/uilo-kit-lockup-dark.svg',
        alt: 'Uilo Kit',
        width: 168,
      },
    },
  },
});
