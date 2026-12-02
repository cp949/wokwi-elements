import { html, LitElement, svg } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import type { ElementPin } from './pin.js';
import { mmToPix } from './utils/units.js';

// 그림 치수(mm). 시판 ULN2003 모듈을 참고한 근사 치수다. 핀 간격 2.54mm만 규격 값이다.
const boardWidth = 34;
const boardHeight = 32;
const pitch = 2.54;
const centerX = boardWidth / 2;

// 입력 핀 줄(IN1~IN4, VCC, GND)은 아래쪽 가장자리, 모터 소켓(M1~M5)은 위쪽 가장자리에 둔다.
const headerY = 29.2;
const socketY = 3.5;
const headerX = (index: number) => centerX + (index - 2.5) * pitch;
const socketX = (index: number) => centerX + (index - 2) * pitch;

// LED는 대응하는 IN 핀 바로 위에 놓는다.
const ledY = 23;
const ledCount = 4;

const headerNames = ['IN1', 'IN2', 'IN3', 'IN4', 'VCC', 'GND'];

const ledOnColor = '#ff3b30';
const ledOffColor = '#5b1d1d';

/**
 * 28BYJ-48 스테퍼 모터를 구동하는 ULN2003 드라이버 모듈.
 *
 * 아래쪽 6핀 줄은 `IN1`~`IN4` 입력과 `VCC`, `GND` 전원이다. 위쪽 5핀 소켓 `M1`~`M5`는 모터 커넥터다.
 * 핀 간격은 2.54mm다. `leds`로 `IN1`~`IN4`에 대응하는 LED 4개의 켜짐을 정한다.
 */
@customElement('wokwi-uln2003')
export class Uln2003Element extends LitElement {
  /**
   * `IN1`~`IN4`에 대응하는 LED 4개의 켜짐 상태. 인덱스 `i`가 참이면 `IN{i+1}` LED를 켠 색으로 그린다.
   * 배열 원소를 직접 바꾸면(`leds[0] = true`) 다시 그리지 않는다. 새 배열을 대입한다.
   */
  @property({ type: Array }) leds: boolean[] = [false, false, false, false];

  /**
   * 핀 목록. 순서는 `IN1`~`IN4`, `VCC`, `GND`, `M1`~`M5`다.
   * 좌표는 요소 왼쪽 위 모서리를 원점으로 하는 px 단위다.
   */
  readonly pinInfo: ElementPin[] = [
    ...headerNames.map((name, index): ElementPin => {
      const power = name === 'VCC' || name === 'GND';
      return {
        name,
        x: headerX(index) * mmToPix,
        y: headerY * mmToPix,
        signals: power ? [{ type: 'power', signal: name }] : [],
      };
    }),
    ...[1, 2, 3, 4, 5].map((n, index): ElementPin => ({
      name: `M${n}`,
      x: socketX(index) * mmToPix,
      y: socketY * mmToPix,
      signals: [],
    })),
  ];

  private renderLed(index: number) {
    const on = Boolean(this.leds?.[index]);
    const x = headerX(index);
    return svg`
      <g>
        ${on ? svg`<circle cx="${x}" cy="${ledY}" r="2.2" fill="${ledOnColor}" opacity=".35" />` : ''}
        <rect x="${x - 1.6}" y="${ledY - 0.8}" width="3.2" height="1.6" rx=".3" fill="#d8d8d8" />
        <rect
          x="${x - 1}"
          y="${ledY - 0.6}"
          width="2"
          height="1.2"
          rx=".2"
          fill="${on ? ledOnColor : ledOffColor}"
        />
      </g>
    `;
  }

  render() {
    const icLeft = centerX - 9.6;
    const icPins = Array.from({ length: 8 }, (_, i) => icLeft + 1.27 + i * pitch);
    return html`
      <svg
        width="${boardWidth}mm"
        height="${boardHeight}mm"
        version="1.1"
        viewBox="0 0 ${boardWidth * mmToPix} ${boardHeight * mmToPix}"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g transform="scale(${mmToPix})">
          <!-- 기판 -->
          <rect width="${boardWidth}" height="${boardHeight}" rx="1" fill="#1f5fa8" />
          <circle cx="2.5" cy="2.5" r="1.1" fill="#d9d9d9" />
          <circle cx="${boardWidth - 2.5}" cy="2.5" r="1.1" fill="#d9d9d9" />
          <circle cx="2.5" cy="${boardHeight - 2.5}" r="1.1" fill="#d9d9d9" />
          <circle cx="${boardWidth - 2.5}" cy="${boardHeight - 2.5}" r="1.1" fill="#d9d9d9" />

          <!-- 모터 소켓 M1~M5 -->
          <rect
            x="${socketX(0) - 1.8}"
            y="0.8"
            width="${4 * pitch + 3.6}"
            height="5.4"
            rx=".4"
            fill="#f2f2f2"
          />
          ${[0, 1, 2, 3, 4].map(
            (i) =>
              svg`<rect x="${socketX(i) - 0.7}" y="${socketY - 0.7}" width="1.4" height="1.4" fill="#222" />`,
          )}

          <!-- ULN2003 IC -->
          ${icPins.map(
            (x) => svg`
              <rect x="${x - 0.35}" y="12" width=".7" height="1" fill="#c0c0c0" />
              <rect x="${x - 0.35}" y="19" width=".7" height="1" fill="#c0c0c0" />
            `,
          )}
          <rect x="${icLeft}" y="13" width="19.2" height="6" rx=".4" fill="#262626" />
          <text
            x="${centerX}"
            y="16.6"
            font-family="monospace"
            font-size="1.9"
            text-anchor="middle"
            fill="#9a9a9a"
          >
            ULN2003A
          </text>

          <!-- LED와 입력 핀 이름 -->
          ${Array.from({ length: ledCount }, (_, i) => this.renderLed(i))}
          ${headerNames.map(
            (name, i) => svg`
              <text
                x="${headerX(i)}"
                y="26.6"
                font-family="monospace"
                font-size="1.1"
                text-anchor="middle"
                fill="#ffffff"
              >
                ${name}
              </text>
            `,
          )}

          <!-- 입력 핀 줄 IN1~IN4, VCC, GND -->
          <rect
            x="${headerX(0) - 1.27}"
            y="${headerY - 1.27}"
            width="${5 * pitch + 2.54}"
            height="2.54"
            fill="#222"
          />
          ${headerNames.map(
            (_, i) => svg`<circle cx="${headerX(i)}" cy="${headerY}" r=".7" fill="#e6c25a" />`,
          )}
        </g>
      </svg>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'wokwi-uln2003': Uln2003Element;
  }
}
