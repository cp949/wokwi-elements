export const parameters = {
  actions: { argTypesRegex: '^on[A-Z].*' },
};

import { setCustomElements } from '@storybook/web-components-vite';
import customElements from '@cp949/wokwi-elements/custom-elements.json';

import '@cp949/wokwi-elements/dist/esm/utils/show-pins-element';

// Configure Storybook Docs Addon for Web Components
setCustomElements(customElements);
