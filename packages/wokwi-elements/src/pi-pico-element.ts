import { css, html, LitElement, svg } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { analog, type ElementPin, i2c, type PinSignalInfo, spi, usart, GND, VCC } from './pin.js';

// 핀 이름과 신호의 출처는 공식 Pico 핀 배치 PDF(RP-008309-DS-1-Pico-R3-A4-Pinout)와
// RP2040 데이터시트 RP-008371-DS-2 1.4.3 Table 2다.

/** 위 줄 핀 이름. 왼쪽에서 오른쪽으로 물리 핀 40에서 21 순서다. */
const TOP_ROW = [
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

/** 아래 줄 핀 이름. 왼쪽에서 오른쪽으로 물리 핀 1에서 20 순서다. */
const BOTTOM_ROW = [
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

// 기능마다 그 기능을 낼 수 있는 GPIO 번호를 적는다. 헤더에 없는 GPIO(23, 24, 25, 29)는 쓰지 않는다.
const GPIO_FUNCTIONS: Array<[PinSignalInfo, number[]]> = [
  [i2c('SDA', 0), [0, 4, 8, 12, 16, 20, 28]],
  [i2c('SCL', 0), [1, 5, 9, 13, 17, 21]],
  [i2c('SDA', 1), [2, 6, 10, 14, 18, 22, 26]],
  [i2c('SCL', 1), [3, 7, 11, 15, 19, 27]],
  [spi('MISO', 0), [0, 4, 16, 20]],
  [spi('SS', 0), [1, 5, 17, 21]],
  [spi('SCK', 0), [2, 6, 18, 22]],
  [spi('MOSI', 0), [3, 7, 19]],
  [spi('MISO', 1), [8, 12, 28]],
  [spi('SS', 1), [9, 13]],
  [spi('SCK', 1), [10, 14, 26]],
  [spi('MOSI', 1), [11, 15, 27]],
  [usart('TX', 0), [0, 12, 16, 28]],
  [usart('RX', 0), [1, 13, 17]],
  [usart('TX', 1), [4, 8, 20]],
  [usart('RX', 1), [5, 9, 21]],
  [analog(0), [26]],
  [analog(1), [27]],
  [analog(2), [28]],
];

// GPIO가 아닌 핀의 신호. 여기 없는 이름(VSYS, 3V3_EN, ADC_VREF, RUN)은 신호가 없다.
// VSYS 전압은 보드 데이터시트 원문으로 확인하지 못해 비워 둔다.
const FIXED_SIGNALS: Record<string, PinSignalInfo[]> = {
  VBUS: [VCC(5)],
  '3V3': [VCC(3.3)],
  AGND: [GND()],
};

function signalsOf(name: string): PinSignalInfo[] {
  if (name.startsWith('GND.')) return [GND()];
  const gpio = /^GP(\d+)$/.exec(name);
  if (!gpio) return FIXED_SIGNALS[name] ?? [];
  const index = Number(gpio[1]);
  const functions = GPIO_FUNCTIONS.filter(([, gpios]) => gpios.includes(index)).map(
    ([signal]) => signal,
  );
  return [{ type: 'pwm' }, ...functions];
}

// 그림 크기는 51mm x 21mm이고 viewBox 단위는 CSS px다(1mm = 3.7795px).
const WIDTH = 192.76;
const HEIGHT = 79.37;

// 핀 좌표의 근거는 공식 Pico 데이터시트의 기계 도면(RP-008307-DS Figure 3)이다.
// 도면에서 확인한 값은 줄 간격 17.78mm, 줄에서 긴 변까지 1.61mm,
// 핀 20개가 걸치는 48.26mm(19 x 2.54mm)다.
// FIRST_PIN_X는 도면에 적힌 값이 아니라 계산한 추정값이다.
// 핀 20개가 긴 변 방향 가운데에 놓인다고 가정해 (51 - 48.26) / 2 = 1.37mm(약 5.2px)로 구했다.
const FIRST_PIN_X = 5.2;
const PIN_PITCH = 9.6; // 2.54mm
const TOP_ROW_Y = 6.1;
const BOTTOM_ROW_Y = 73.3;

const round2 = (value: number) => Math.round(value * 100) / 100;
const pinX = (index: number) => round2(FIRST_PIN_X + index * PIN_PITCH);

// 핀 이름표는 글자 한 줄이 핀 줄에서 보드 안쪽으로 뻗도록 세워서 쓴다.
const LABEL_GAP = 5.4; // 구멍 중심에서 글자 시작점까지
const LABEL_FONT_SIZE = 4.5;

// 보드 부품 위치는 도면의 세로 배치를 왼쪽이 USB가 되도록 돌려 옮긴 값이다(mm를 px로 바꾼 값).
// 도면의 USB 커넥터 돌출(1.3mm), 장착 구멍 4개, 가장자리 반원 구멍은 그리지 않는다.
// 이 요소들은 핀 좌표와 외부 계약에 영향이 없는 모습 요소라 단순화했다.
const CENTER_Y = HEIGHT / 2;
const USB_WIDTH = 17;
const USB_HEIGHT = 30.2; // 8mm
const CHIP_SIZE = 26.5; // 7mm
const CHIP_CENTER_X = 98.3;

/**
 * Raspberry Pi Pico 보드. USB 커넥터가 왼쪽에 있는 가로 그림이다.
 *
 * 핀은 40개다. 위 줄이 물리 핀 40에서 21(왼쪽에서 오른쪽), 아래 줄이 물리 핀 1에서 20이다.
 * `ElementPin.number`는 물리 핀 번호다. GND 핀은 물리 번호 순서로 `GND.1`에서 `GND.7`이다.
 * `led`는 보드 LED(GP25)의 켜짐이다. 핀 값을 이 속성에 넣는 일은 쓰는 쪽이 맡는다.
 */
@customElement('wokwi-pi-pico')
export class PiPicoElement extends LitElement {
  @property({ type: Boolean }) led = false;

  readonly pinInfo: ElementPin[] = [
    ...TOP_ROW.map((name, i) => ({
      name,
      number: 40 - i,
      x: pinX(i),
      y: TOP_ROW_Y,
      signals: signalsOf(name),
    })),
    ...BOTTOM_ROW.map((name, i) => ({
      name,
      number: 1 + i,
      x: pinX(i),
      y: BOTTOM_ROW_Y,
      signals: signalsOf(name),
    })),
  ];

  static get styles() {
    return css`
      text {
        font-family: monospace;
        user-select: none;
      }
    `;
  }

  render() {
    return html`
      <svg
        width="51mm"
        height="21mm"
        version="1.1"
        viewBox="0 0 ${WIDTH} ${HEIGHT}"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter id="ledFilter" x="-0.8" y="-0.8" height="2.6" width="2.6">
            <feGaussianBlur stdDeviation="1.2" />
          </filter>
        </defs>

        <!-- 보드 -->
        <rect width="${WIDTH}" height="${HEIGHT}" rx="3" fill="#008a37" />

        <!-- 핀 구멍 -->
        ${TOP_ROW.map((_, i) => this.pinHole(pinX(i), TOP_ROW_Y))}
        ${BOTTOM_ROW.map((_, i) => this.pinHole(pinX(i), BOTTOM_ROW_Y))}

        <!-- 핀 이름표. 위 줄은 구멍 아래로, 아래 줄은 구멍 위로 쓴다 -->
        <g fill="#fff" font-size="${LABEL_FONT_SIZE}">
          ${TOP_ROW.map((name, i) => this.pinLabel(name, pinX(i), TOP_ROW_Y + LABEL_GAP, 90))}
          ${BOTTOM_ROW.map((name, i) =>
            this.pinLabel(name, pinX(i), BOTTOM_ROW_Y - LABEL_GAP, -90),
          )}
        </g>

        <!-- 마이크로 USB 커넥터 -->
        <g>
          <rect
            x="0"
            y="${CENTER_Y - USB_HEIGHT / 2}"
            width="${USB_WIDTH}"
            height="${USB_HEIGHT}"
            rx="1"
            fill="#c4c7cc"
            stroke="#8b8e93"
            stroke-width="0.8"
          />
          <rect
            x="0"
            y="${CENTER_Y - USB_HEIGHT / 2 + 4}"
            width="${USB_WIDTH - 4}"
            height="${USB_HEIGHT - 8}"
            fill="#a9acb1"
          />
        </g>

        <!-- BOOTSEL 버튼 -->
        <g>
          <rect x="39.1" y="46.6" width="12.6" height="12.6" rx="1.2" fill="#e6e6e6" />
          <rect
            x="39.1"
            y="46.6"
            width="12.6"
            height="12.6"
            rx="1.2"
            fill="none"
            stroke="#8b8e93"
            stroke-width="0.6"
          />
          <circle cx="45.4" cy="52.9" r="3.6" fill="#2b2b2b" />
        </g>

        <!-- 보드 LED(GP25). 켜지면 초록 빛을 번지게 그린다 -->
        <rect
          x="23"
          y="31"
          width="6"
          height="3.2"
          rx="0.5"
          fill="${this.led ? '#b6ffb0' : '#cfd8c7'}"
        />
        ${
          this.led &&
          svg`<circle cx="26" cy="32.6" r="4" fill="#5dff5d" opacity="0.8" filter="url(#ledFilter)" />`
        }

        <!-- RP2040 칩 -->
        <rect
          x="${CHIP_CENTER_X - CHIP_SIZE / 2}"
          y="${CENTER_Y - CHIP_SIZE / 2}"
          width="${CHIP_SIZE}"
          height="${CHIP_SIZE}"
          rx="1"
          fill="#1d1d1b"
        />
        <circle
          cx="${CHIP_CENTER_X - CHIP_SIZE / 2 + 3}"
          cy="${CENTER_Y + CHIP_SIZE / 2 - 3}"
          r="1"
          fill="#555"
        />

        <!-- 플래시 메모리 칩 -->
        <rect x="123.6" y="42.2" width="9.8" height="12.5" rx="0.6" fill="#1d1d1b" />

        <!-- 디버그 패드(SWCLK, GND, SWDIO) -->
        <g fill="#d9b05a">
          <circle cx="186.8" cy="30.2" r="2" />
          <circle cx="186.8" cy="39.7" r="2" />
          <circle cx="186.8" cy="49.2" r="2" />
        </g>
      </svg>
    `;
  }

  private pinHole(x: number, y: number) {
    return svg`
      <circle cx="${x}" cy="${y}" r="3.2" fill="#d9b05a" />
      <circle cx="${x}" cy="${y}" r="1.9" fill="#1b2a1f" />
    `;
  }

  private pinLabel(name: string, x: number, y: number, rotation: number) {
    const text = name.startsWith('GND.') ? 'GND' : name;
    return svg`
      <text transform="translate(${x} ${y}) rotate(${rotation})" dy=".35em">${text}</text>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'wokwi-pi-pico': PiPicoElement;
  }
}
