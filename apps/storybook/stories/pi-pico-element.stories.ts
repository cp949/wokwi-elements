import { html } from 'lit';
import '@cp949/wokwi-elements/components/pi-pico';

export default {
  title: 'Raspberry Pi Pico',
  component: 'wokwi-pi-pico',
};

const Template = () => html`<wokwi-pi-pico></wokwi-pi-pico>`;

export const Default = Template.bind({});
