import { defineConfig } from 'vite';

const browserBundle = { format: 'iife', name: 'elements', comments: { legal: true } };

export default defineConfig({
  // npm pack --json의 표준 출력에 Vite 진행 로그가 섞이지 않도록 한다.
  logLevel: 'warn',
  publicDir: false,
  build: {
    target: 'es2022',
    emptyOutDir: false,
    lib: { entry: 'dist/esm/index.js' },
    rolldownOptions: {
      output: [
        {
          ...browserBundle,
          entryFileNames: 'wokwi-elements.bundle.js',
          minify: false,
          comments: true,
        },
        { ...browserBundle, entryFileNames: 'wokwi-elements.bundle.min.js', minify: true },
      ],
    },
  },
});
