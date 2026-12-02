import { html } from 'lit';
import '@cp949/wokwi-elements/components/dc-motor';

export default {
  title: 'Dc Motor',
  component: 'wokwi-dc-motor',
  argTypes: {
    angle: { control: { type: 'number' } },
  },
  args: {
    angle: 0,
  },
};

const Template = ({ angle }) => html`<wokwi-dc-motor angle=${angle}></wokwi-dc-motor>`;

export const Default = Template.bind({});
Default.args = { angle: 0 };

export const Rotated135 = Template.bind({});
Rotated135.args = { angle: 135 };
