import { html } from 'lit';
import '@cp949/wokwi-elements/components/uln2003';

export default {
  title: 'Uln2003',
  component: 'wokwi-uln2003',
  argTypes: {
    leds: { control: { type: 'object' } },
  },
  args: {
    leds: [false, false, false, false],
  },
};

const Template = ({ leds }) => html`<wokwi-uln2003 .leds=${leds}></wokwi-uln2003>`;

export const Off = Template.bind({});
Off.args = { leds: [false, false, false, false] };

export const AllOn = Template.bind({});
AllOn.args = { leds: [true, true, true, true] };
