import { fileURLToPath } from 'node:url';
import { mergeConfig } from 'vite';

// 부품은 라이브러리의 dist가 아니라 src에서 읽는다. 부품을 고치면 라이브러리 빌드 없이 화면에 반영된다.
const src = fileURLToPath(new URL('../../../packages/wokwi-elements/src', import.meta.url));

export default {
  framework: {
    name: '@storybook/web-components-vite',
    options: {
      customElementsManifest: '../../../packages/wokwi-elements/dist/custom-elements.json',
    },
  },
  stories: ['../stories/**/*.stories.mdx', '../stories/**/*.stories.@(js|jsx|ts|tsx)'],
  addons: ['@storybook/addon-docs'],
  viteFinal: (config) =>
    mergeConfig(config, {
      resolve: {
        alias: [
          { find: /^@cp949\/wokwi-elements$/, replacement: `${src}/index.ts` },
          {
            find: /^@cp949\/wokwi-elements\/components\/(.+)$/,
            replacement: `${src}/$1-element.ts`,
          },
          {
            find: /^@cp949\/wokwi-elements\/dist\/esm\/(.+?)(\.js)?$/,
            replacement: `${src}/$1.ts`,
          },
        ],
      },
    }),
};
