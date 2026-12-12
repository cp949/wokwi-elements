// 시각 회귀 테스트. 폰트에 따라 글자 픽셀이 달라지므로 Playwright 공식 Docker 이미지에서만 실행한다.
// 로컬: pnpm run test:visual:docker (기준 이미지 갱신: pnpm run test:visual:docker --update)
import { afterEach, describe, expect, it } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { mountElement, publicElements } from './utils/test-elements.js';

afterEach(() => {
  document.body.replaceChildren();
});

describe('공개 부품 기본 모습', () => {
  it.each(publicElements)('$tag', async ({ tag }) => {
    // 부품을 붙이기 전에 포인터를 비어 있는 본문으로 옮겨 hover 상태를 방지한다.
    await userEvent.unhover(document.body);
    const { wrapper } = await mountElement(tag);
    expect(wrapper.matches(':hover')).toBe(false);
    // 기본 threshold(0.1)는 파랑과 청록 같은 색 변경을 같은 색으로 본다.
    // 폰트가 고정된 Docker에서만 돌아 결과가 일정하므로 색 차이를 허용하지 않는다.
    await expect.element(page.elementLocator(wrapper)).toMatchScreenshot(tag, {
      comparatorName: 'pixelmatch',
      comparatorOptions: { threshold: 0 },
    });
  });
});
