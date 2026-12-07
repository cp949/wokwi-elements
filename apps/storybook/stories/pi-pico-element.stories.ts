import { html } from 'lit';
import '@cp949/wokwi-elements/components/pi-pico';

export default {
  title: 'Raspberry Pi Pico',
  component: 'wokwi-pi-pico',
};

const Template = ({ led }: { led: boolean }) => html`<wokwi-pi-pico ?led=${led}></wokwi-pi-pico>`;

export const Default = Template.bind({});
Default.args = { led: false };

export const LedOn = Template.bind({});
LedOn.args = { led: true };
