import { afterEach, describe, expect, it } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { LEDElement } from './led-element.js';
import { PotentiometerElement } from './potentiometer-element.js';
import { PushbuttonElement } from './pushbutton-element.js';
import { SSD1306Element } from './ssd1306-element.js';
import { mountElement } from './utils/test-elements.js';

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

describe('모터 부품', () => {
  // 핀 이름과 순서는 모터 연결 코드가 쓰는 외부 계약이다. elements.spec.ts는 이름의 고유성만 본다.
  it('wokwi-uln2003과 wokwi-28byj-48은 모터 연결 코드가 쓰는 핀 이름을 그 순서로 낸다', async () => {
    const uln2003 = await mountElement('wokwi-uln2003');
    const motor = await mountElement('wokwi-28byj-48');

    expect(uln2003.element.pinInfo?.map((p) => p.name)).toEqual([
      'IN1',
      'IN2',
      'IN3',
      'IN4',
      'VCC',
      'GND',
      'M1',
      'M2',
      'M3',
      'M4',
      'M5',
    ]);
    expect(motor.element.pinInfo?.map((p) => p.name)).toEqual(['1', '2', '3', '4', '5']);
  });

  it('wokwi-l298n은 모터 연결 코드가 쓰는 핀 이름을 그 순서로 낸다', async () => {
    const l298n = await mountElement('wokwi-l298n');

    expect(l298n.element.pinInfo?.map((p) => p.name)).toEqual([
      '12V',
      'GND',
      '5V',
      'ENA',
      'IN1',
      'IN2',
      'IN3',
      'IN4',
      'ENB',
      'OUT1',
      'OUT2',
      'OUT3',
      'OUT4',
    ]);
  });

  it('wokwi-dc-motor는 모터 연결 코드가 쓰는 핀 이름을 그 순서로 낸다', async () => {
    const motor = await mountElement('wokwi-dc-motor');

    expect(motor.element.pinInfo?.map((p) => p.name)).toEqual(['1', '2']);
  });

  it('wokwi-a4988은 모터 연결 코드가 쓰는 핀 이름을 그 순서로 낸다', async () => {
    const a4988 = await mountElement('wokwi-a4988');

    expect(a4988.element.pinInfo?.map((p) => p.name)).toEqual([
      'EN',
      'MS1',
      'MS2',
      'MS3',
      'RST',
      'SLP',
      'STEP',
      'DIR',
      'VMOT',
      'GND',
      '1A',
      '1B',
      '2A',
      '2B',
      'VDD',
      'GND.2',
    ]);
  });
});
