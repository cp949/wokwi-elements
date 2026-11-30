// 시각 회귀 테스트. 폰트에 따라 글자 픽셀이 달라지므로 Playwright 공식 Docker 이미지에서만 실행한다.
// 로컬: npm run test:visual:docker (기준 이미지 갱신: npm run test:visual:docker -- --update)
import { afterEach, describe, expect, it } from 'vitest';
import { page } from 'vitest/browser';
import { mountElement, publicElements } from './utils/test-elements.js';

afterEach(() => {
  document.body.replaceChildren();
});

describe('공개 부품 기본 모습', () => {
  it.each(publicElements)('$tag', async ({ tag }) => {
    const { wrapper } = await mountElement(tag);
    await expect.element(page.elementLocator(wrapper)).toMatchScreenshot(tag);
  });
});
