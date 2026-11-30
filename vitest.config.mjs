import { playwright } from '@vitest/browser-playwright';
import { defineConfig } from 'vitest/config';

// Vitest가 instances 객체에 프로젝트 이름을 기록하므로 프로젝트마다 새 객체를 만든다.
const browser = () => ({
  enabled: true,
  headless: true,
  provider: playwright(),
  instances: [{ browser: 'chromium' }],
});

export default defineConfig({
  test: {
    projects: [
      {
        test: {
          name: 'unit',
          include: ['src/**/*.spec.ts'],
          exclude: ['src/**/*.visual.spec.ts'],
          browser: browser(),
        },
      },
      {
        // 폰트 차이로 결과가 달라지므로 Playwright Docker 이미지에서만 실행한다.
        test: {
          name: 'visual',
          include: ['src/**/*.visual.spec.ts'],
          browser: browser(),
        },
      },
    ],
  },
});
