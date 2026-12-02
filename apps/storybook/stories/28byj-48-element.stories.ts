import { html } from 'lit';
import '@cp949/wokwi-elements/components/28byj-48';

export default {
  title: '28BYJ-48',
  component: 'wokwi-28byj-48',
  argTypes: {
    angle: { control: { type: 'number' } },
  },
  args: {
    angle: 0,
  },
};

const Template = ({ angle }) => html`<wokwi-28byj-48 angle=${angle}></wokwi-28byj-48>`;

export const Default = Template.bind({});
Default.args = { angle: 0 };

export const Rotated135 = Template.bind({});
Rotated135.args = { angle: 135 };
