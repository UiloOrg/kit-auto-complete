import '../../../../commons/tokens/src/styles/tokens.css';

import { createApp } from 'vue';

import BasicDemo from '../../examples/BasicDemo.vue';
import EventsDemo from '../../examples/EventsDemo.vue';
import FilterDemo from '../../examples/FilterDemo.vue';
import FreeInputDemo from '../../examples/FreeInputDemo.vue';
import InnerDemo from '../../examples/InnerDemo.vue';
import KeyboardDemo from '../../examples/KeyboardDemo.vue';
import MobileModeDemo from '../../examples/MobileModeDemo.vue';
import PlacementDemo from '../../examples/PlacementDemo.vue';
import RemoteDemo from '../../examples/RemoteDemo.vue';
import SizesDemo from '../../examples/SizesDemo.vue';
import SlotsDemo from '../../examples/SlotsDemo.vue';
import StatesDemo from '../../examples/StatesDemo.vue';

import AutoCompleteCoverageDemo from './AutoCompleteCoverageDemo.vue';

const demos = {
  basic: BasicDemo,
  sizes: SizesDemo,
  states: StatesDemo,
  filter: FilterDemo,
  freeInput: FreeInputDemo,
  keyboard: KeyboardDemo,
  remote: RemoteDemo,
  slots: SlotsDemo,
  events: EventsDemo,
  inner: InnerDemo,
  placement: PlacementDemo,
  mobileMode: MobileModeDemo,
  lab: AutoCompleteCoverageDemo,
} as const;

const key = new URLSearchParams(window.location.search).get('demo') ?? 'basic';
createApp(demos[key as keyof typeof demos] ?? BasicDemo).mount('#app');
