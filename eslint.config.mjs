import js from '@eslint/js';
import { defineConfig } from 'eslint/config';
import prettier from 'eslint-config-prettier/flat';
import lit from 'eslint-plugin-lit';
import storybook from 'eslint-plugin-storybook';
import wc from 'eslint-plugin-wc';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default defineConfig({
  files: ['src/**/*.ts'],
  extends: [
    js.configs.recommended,
    tseslint.configs.recommended,
    wc.configs['flat/recommended'],
    lit.configs['flat/recommended'],
    storybook.configs['flat/recommended'],
    // 포맷은 Prettier가 따로 검사하므로 충돌하는 규칙만 끈다.
    prettier,
  ],
  languageOptions: {
    globals: { ...globals.browser, ...globals.node },
  },
});
