import { html } from 'lit';
import '@cp949/wokwi-elements/components/heart-beat-sensor';

export default {
  title: 'Heart Beat Sensor',
  component: 'wokwi-heart-beat-sensor',
};

const Template = () => html`<wokwi-heart-beat-sensor></wokwi-heart-beat-sensor>`;

export const Default = Template.bind({});
