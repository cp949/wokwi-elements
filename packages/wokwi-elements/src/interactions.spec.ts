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

describe('wokwi-pi-pico', () => {
  // 위 줄(물리 핀 40→21)과 아래 줄(1→20) 순서는 arduino-sim이 읽는 외부 계약이다.
  // 이름 목록은 일부러 import하지 않고 리터럴로 둔다. 이름이 바뀌면 시험이 실패해야 한다.
  const topRow = [
    'VBUS',
    'VSYS',
    'GND.7',
    '3V3_EN',
    '3V3',
    'ADC_VREF',
    'GP28',
    'AGND',
    'GP27',
    'GP26',
    'RUN',
    'GP22',
    'GND.6',
    'GP21',
    'GP20',
    'GP19',
    'GP18',
    'GND.5',
    'GP17',
    'GP16',
  ];
  const bottomRow = [
    'GP0',
    'GP1',
    'GND.1',
    'GP2',
    'GP3',
    'GP4',
    'GP5',
    'GND.2',
    'GP6',
    'GP7',
    'GP8',
    'GP9',
    'GND.3',
    'GP10',
    'GP11',
    'GP12',
    'GP13',
    'GND.4',
    'GP14',
    'GP15',
  ];

  it('핀 이름 40개가 계약과 같고 헤더에 없는 GPIO가 없다', async () => {
    const { element } = await mountElement('wokwi-pi-pico');
    const names = element.pinInfo?.map((pin) => pin.name) ?? [];

    expect(names).toHaveLength(40);
    expect(new Set(names)).toEqual(new Set([...topRow, ...bottomRow]));
    for (const absent of ['GP23', 'GP24', 'GP25', 'GP29']) {
      expect(names).not.toContain(absent);
    }
    const numbers = (element.pinInfo ?? []).map((pin) => pin.number);
    expect([...numbers].sort((a, b) => (a ?? 0) - (b ?? 0))).toEqual(
      Array.from({ length: 40 }, (_, i) => i + 1),
    );
  });

  it('위 줄은 물리 핀 40에서 21로, 아래 줄은 1에서 20으로 왼쪽에서 오른쪽에 놓이고 간격은 9.6이다', async () => {
    const { element } = await mountElement('wokwi-pi-pico');
    const pins = element.pinInfo ?? [];
    const top = pins.filter((pin) => (pin.number ?? 0) >= 21).sort((a, b) => b.number! - a.number!);
    const bottom = pins
      .filter((pin) => (pin.number ?? 0) <= 20)
      .sort((a, b) => a.number! - b.number!);

    // 물리 핀 번호와 이름의 대응이 계약 표와 같다
    expect(top.map((pin) => pin.name)).toEqual(topRow);
    expect(bottom.map((pin) => pin.name)).toEqual(bottomRow);
    expect(top).toHaveLength(20);
    expect(bottom).toHaveLength(20);

    // 한 줄의 y는 모두 같고 위 줄이 아래 줄보다 위에 있다
    expect(new Set(top.map((pin) => pin.y)).size).toBe(1);
    expect(new Set(bottom.map((pin) => pin.y)).size).toBe(1);
    expect(top[0].y).toBeLessThan(bottom[0].y);

    // 왼쪽에서 오른쪽으로 9.6씩 늘어난다
    for (const row of [top, bottom]) {
      for (let i = 1; i < row.length; i++) {
        expect(row[i].x - row[i - 1].x).toBeCloseTo(9.6, 5);
      }
    }
  });

  it('GP4와 GP26의 신호와 전원 핀의 전압이 사실 표와 같다', async () => {
    const { element } = await mountElement('wokwi-pi-pico');
    const signalsOf = (name: string) => element.pinInfo?.find((pin) => pin.name === name)?.signals;

    expect(signalsOf('GP4')).toEqual(
      expect.arrayContaining([
        { type: 'pwm' },
        { type: 'usart', signal: 'TX', bus: 1 },
        { type: 'i2c', signal: 'SDA', bus: 0 },
        { type: 'spi', signal: 'MISO', bus: 0 },
      ]),
    );
    expect(signalsOf('GP26')).toEqual(
      expect.arrayContaining([
        { type: 'analog', channel: 0 },
        { type: 'i2c', signal: 'SDA', bus: 1 },
        { type: 'spi', signal: 'SCK', bus: 1 },
        { type: 'pwm' },
      ]),
    );
    expect(signalsOf('VBUS')).toEqual([{ type: 'power', signal: 'VCC', voltage: 5 }]);
    expect(signalsOf('3V3')).toEqual([{ type: 'power', signal: 'VCC', voltage: 3.3 }]);
    expect(signalsOf('GND.1')).toEqual([{ type: 'power', signal: 'GND' }]);
    expect(signalsOf('AGND')).toEqual([{ type: 'power', signal: 'GND' }]);
    expect(signalsOf('VSYS')).toEqual([]);
  });

  it('led 속성을 켜면 보드 LED에 빛을 그리고 끄면 지운다', async () => {
    const { element } = await mountElement('wokwi-pi-pico');
    const glow = () => element.shadowRoot?.querySelector('circle[filter="url(#ledFilter)"]');

    expect(glow()).toBeNull();
    element.setAttribute('led', '');
    await element.updateComplete;
    expect(glow()).not.toBeNull();
    element.removeAttribute('led');
    await element.updateComplete;
    expect(glow()).toBeNull();
  });
});
