// 브라우저 테스트 전용 헬퍼. tsconfig.build.json에서 배포 대상에서 제외한다.
import * as exported from '../index.js';
import type { ElementPin } from '../pin.js';

export type WokwiElement = HTMLElement & {
  updateComplete: Promise<boolean>;
  // 무선 부품(wokwi-ir-remote)은 핀이 없어 pinInfo를 정의하지 않는다.
  pinInfo?: ElementPin[];
};

/** index.ts에서 내보낸 값 중 커스텀 요소로 등록된 클래스 목록 */
export const publicElements = Object.entries(exported as Record<string, unknown>)
  .filter((entry): entry is [string, CustomElementConstructor] => {
    const value = entry[1];
    return typeof value === 'function' && value.prototype instanceof HTMLElement;
  })
  .map(([name, ctor]) => ({ name, tag: customElements.getName(ctor) ?? '' }));

/**
 * 부품을 inline-block 래퍼에 넣어 문서에 붙이고 첫 렌더링을 기다린다.
 * :host가 inline인 부품은 호스트 박스가 한 줄 높이라서, 크기 측정과 스크린샷은 래퍼를 기준으로 한다.
 */
export async function mountElement(tag: string) {
  const wrapper = document.createElement('div');
  wrapper.style.display = 'inline-block';
  const element = document.createElement(tag) as WokwiElement;
  wrapper.append(element);
  document.body.append(wrapper);
  await element.updateComplete;
  return { element, wrapper };
}
