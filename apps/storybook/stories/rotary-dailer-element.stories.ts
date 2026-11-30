import { html } from 'lit';
import { action } from 'storybook/actions';
import '@cp949/wokwi-elements/components/rotary-dialer';

export default {
  title: 'Rotary Dialer',
  component: 'wokwi-rotary-dialer',
};

export const Default = () => html`
  <wokwi-rotary-dialer
    @dial=${action('dial')}
    @dial-start=${action('dial-start')}
    @dial-end=${action('dial-end')}
  ></wokwi-rotary-dialer>
`;
