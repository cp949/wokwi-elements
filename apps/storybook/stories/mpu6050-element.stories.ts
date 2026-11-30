import { html } from 'lit';
import '@cp949/wokwi-elements/components/mpu6050';

export default {
  title: 'MPU6050',
  component: 'wokwi-mpu6050',
  argTypes: {
    led1: { control: { type: 'boolean' } },
  },
  args: {
    led1: false,
  },
};

const Template = ({ led1 }) => html` <wokwi-mpu6050 .led1=${led1}></wokwi-mpu6050>`;

export const Default = Template.bind({});
