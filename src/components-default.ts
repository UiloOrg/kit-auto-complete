import type {
  Props as UAutoCompleteProps,
  Emits as UAutoCompleteEmits,
  Slots as UAutoCompleteSlots,
} from './UAutoComplete.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    UAutoComplete?: UiloComponentDefault<
      UAutoCompleteProps,
      UAutoCompleteEmits,
      UAutoCompleteSlots
    >;
  }
}
