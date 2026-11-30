import { html } from 'lit';
import '@cp949/wokwi-elements/components/photoresistor-sensor';

export default {
  title: 'Photoresistor Sensor',
  component: 'wokwi-photoresistor-sensor',
  argTypes: {
    ledPower: { control: { type: 'boolean' } },
    ledDO: { control: { type: 'boolean' } },
  },
  args: {
    ledPower: false,
    ledDO: false,
  },
};

const Template = ({ ledPower, ledDO }) =>
  html`<wokwi-photoresistor-sensor .ledPower=${ledPower} .ledDO=${ledDO}>
  </wokwi-photoresistor-sensor>`;

export const Default = Template.bind({});
