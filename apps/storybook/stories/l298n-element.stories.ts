import { html } from 'lit';
import '@cp949/wokwi-elements/components/l298n';

export default {
  title: 'L298n',
  component: 'wokwi-l298n',
};

const Template = () => html`<wokwi-l298n></wokwi-l298n>`;

export const Default = Template.bind({});
