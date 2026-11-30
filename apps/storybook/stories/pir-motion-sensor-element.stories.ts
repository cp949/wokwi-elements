import { html } from 'lit';
import '@cp949/wokwi-elements/components/pir-motion-sensor';

export default {
  title: 'PIR Motion Sensor',
  component: 'wokwi-pir-motion-sensor',
};

const Template = () => html` <wokwi-pir-motion-sensor></wokwi-pir-motion-sensor> `;

export const Default = Template.bind({});
