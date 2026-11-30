import { afterEach, describe, expect, it } from 'vitest';
import { mountElement, publicElements } from './utils/test-elements.js';

// 핀이 그림 영역 밖에 있는 기존 부품. 동작을 바꾸지 않고 현재 상태를 기록한다.
const pinsOutsideDrawing = new Set([
  // connector=false 기본값에서는 커넥터를 그리지 않지만 핀은 커넥터 끝 위치(y=338)에 둔다.
  'wokwi-membrane-keypad',
  // 핀 y를 rows * (rowSpacing + pixelHeight)로 계산해 그림 높이보다 rowSpacing만큼 아래에 있다.
  'wokwi-neopixel-matrix',
]);

afterEach(() => {
  document.body.replaceChildren();
});

describe('공개 부품', () => {
  it('index.ts가 내보내는 클래스는 모두 wokwi- 태그로 등록된다', () => {
    expect(publicElements.length).toBeGreaterThan(0);
    for (const { name, tag } of publicElements) {
      expect(tag, name).toMatch(/^wokwi-/);
    }
  });

  describe.each(publicElements)('$tag', ({ tag }) => {
    it('Shadow DOM에 SVG 또는 canvas를 렌더링한다', async () => {
      const { element } = await mountElement(tag);
      expect(element.shadowRoot?.querySelector('svg, canvas')).not.toBeNull();
    });

    it('핀 이름이 고유하고 좌표가 유한한 숫자다', async () => {
      const { element } = await mountElement(tag);
      const pins = element.pinInfo ?? [];
      expect(Array.isArray(pins)).toBe(true);

      const names = pins.map((pin) => pin.name);
      expect(new Set(names).size, `중복된 핀 이름: ${names}`).toBe(names.length);
      for (const pin of pins) {
        expect(Number.isFinite(pin.x), `${pin.name}.x`).toBe(true);
        expect(Number.isFinite(pin.y), `${pin.name}.y`).toBe(true);
      }
    });

    it.skipIf(pinsOutsideDrawing.has(tag))('핀 좌표가 렌더링된 부품 영역 안에 있다', async () => {
      const { element, wrapper } = await mountElement(tag);
      const { width, height } = wrapper.getBoundingClientRect();
      // 핀은 부품 가장자리에 걸칠 수 있으므로 1px 오차를 허용한다.
      for (const pin of element.pinInfo ?? []) {
        expect(pin.x, `${pin.name}.x`).toBeGreaterThanOrEqual(-1);
        expect(pin.x, `${pin.name}.x`).toBeLessThanOrEqual(width + 1);
        expect(pin.y, `${pin.name}.y`).toBeGreaterThanOrEqual(-1);
        expect(pin.y, `${pin.name}.y`).toBeLessThanOrEqual(height + 1);
      }
    });
  });
});
