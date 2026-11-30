import { html } from 'lit';
import { action } from 'storybook/actions';
import '@cp949/wokwi-elements/components/slide-switch';

export default {
  title: 'Slide Switch',
  component: 'wokwi-slide-switch',
};

export const SlideSwitch = () =>
  html`<wokwi-slide-switch @input=${action('input')}></wokwi-slide-switch>`;
