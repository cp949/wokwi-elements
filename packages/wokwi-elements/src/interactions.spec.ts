import { afterEach, describe, expect, it } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { LEDElement } from './led-element.js';
import { PotentiometerElement } from './potentiometer-element.js';
import { PushbuttonElement } from './pushbutton-element.js';
import { SSD1306Element } from './ssd1306-element.js';

async function mount<T extends HTMLElement & { updateComplete: Promise<boolean> }>(element: T) {
  document.body.append(element);
  await element.updateComplete;
  return element;
}

afterEach(() => {
  document.body.replaceChildren();
});

describe('wokwi-pushbutton', () => {
  it('마우스와 키보드 조작은 누름과 해제 이벤트를 전달한다', async () => {
    const element = await mount(new PushbuttonElement());
    const events: Array<[string, boolean]> = [];
    for (const type of ['button-press', 'button-release']) {
      element.addEventListener(type, () => events.push([type, element.pressed]));
    }

    const button = page.getByRole('button');
    await button.click();
    await userEvent.keyboard('[Space]');

    expect(events).toEqual([
      ['button-press', true],
      ['button-release', false],
      ['button-press', true],
      ['button-release', false],
    ]);
  });
});

describe('wokwi-led', () => {
  it('뒤집으면 양극과 음극 좌표가 바뀌고 핀 변경 이벤트가 한 번 발생한다', async () => {
    const element = await mount(new LEDElement());
    const pinX = () => element.pinInfo.map(({ name, x }) => [name, x]);
    expect(pinX()).toEqual([
      ['A', 25],
      ['C', 15],
    ]);

    let changes = 0;
    element.addEventListener('pininfo-change', () => changes++);
    element.flip = true;
    await element.updateComplete;

    expect(pinX()).toEqual([
      ['A', 15],
      ['C', 25],
    ]);
    expect(changes).toBe(1);
  });
});

describe('wokwi-ssd1306', () => {
  it('redraw는 imageData에서 바꾼 픽셀을 캔버스에 반영한다', async () => {
    const element = await mount(new SSD1306Element());

    element.imageData.data.set([255, 255, 255, 255]);
    element.redraw();

    const ctx = element.shadowRoot!.querySelector('canvas')!.getContext('2d')!;
    expect([...ctx.getImageData(0, 0, 1, 1).data]).toEqual([255, 255, 255, 255]);
  });
});

describe('wokwi-potentiometer', () => {
  it('이름이 있는 슬라이더 하나를 제공하고 방향키로 값을 바꾼다', async () => {
    const element = await mount(new PotentiometerElement());

    expect(page.getByRole('slider').elements()).toHaveLength(1);
    const slider = page.getByRole('slider', { name: 'Potentiometer' });
    // 슬라이더 input은 접근성용으로 화면 밖에 숨겨져 있어 클릭 대신 포커스를 준다.
    (slider.element() as HTMLInputElement).focus();
    const before = element.value;
    await userEvent.keyboard('[ArrowRight]');

    expect(element.value).toBe(before + 1);
    await expect.element(slider).toHaveValue(String(before + 1));
  });
});
