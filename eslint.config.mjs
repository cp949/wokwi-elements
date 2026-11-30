import js from '@eslint/js';
import { defineConfig } from 'eslint/config';
import prettierRecommended from 'eslint-plugin-prettier/recommended';
import storybook from 'eslint-plugin-storybook';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default defineConfig({
  files: ['src/**/*.ts'],
  extends: [
    js.configs.recommended,
    tseslint.configs.recommended,
    storybook.configs['flat/recommended'],
    prettierRecommended,
  ],
  languageOptions: {
    globals: { ...globals.browser, ...globals.node },
  },
});
