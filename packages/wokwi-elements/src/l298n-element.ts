import { html, LitElement, svg } from 'lit';
import { customElement } from 'lit/decorators.js';
import type { ElementPin } from './pin.js';
import { mmToPix } from './utils/units.js';

// 그림 치수(mm). 시판 빨간 L298N 모듈을 참고한 근사 치수다. 핀 간격 2.54mm와 5.08mm만 규격 값이다.
const boardWidth = 43;
const boardHeight = 43;
const pitch = 2.54;
const terminalPitch = 5.08;

// 출력 나사 단자는 양쪽 끝에 세로로 놓는다. 왼쪽이 OUT1·OUT2, 오른쪽이 OUT3·OUT4다.
const outLeftX = 4;
const outRightX = boardWidth - 4;
const outTopY = 8;

// 전원 3핀 나사 단자(12V, GND, 5V)는 아래쪽 왼쪽에 가로로 놓는다.
const powerX = (index: number) => 7.5 + index * terminalPitch;
const powerY = 37;

// ENA, IN1~IN4, ENB 2.54mm 핀 줄은 아래쪽 가장자리 오른쪽에 둔다.
const headerNames = ['ENA', 'IN1', 'IN2', 'IN3', 'IN4', 'ENB'];
const headerX = (index: number) => 24.5 + index * pitch;
const headerY = 40.6;

const boardColor = '#b3281f';
const screwBlockColor = '#2f6fd0';

/**
 * L298N 듀얼 H 브리지 DC 모터 드라이버 모듈.
 *
 * 아래쪽 왼쪽 3핀 나사 단자는 `12V`, `GND`, `5V`다. 아래쪽 가장자리 6핀 줄은 `ENA`, `IN1`~`IN4`, `ENB`다.
 * 양쪽 끝의 나사 단자는 모터 출력으로, 왼쪽이 `OUT1`·`OUT2`, 오른쪽이 `OUT3`·`OUT4`다.
 * 나사 단자 핀 간격은 5.08mm, 핀 줄 간격은 2.54mm다.
 */
@customElement('wokwi-l298n')
export class L298nElement extends LitElement {
  /**
   * 핀 목록. 순서는 `12V`, `GND`, `5V`, `ENA`, `IN1`~`IN4`, `ENB`, `OUT1`~`OUT4`다.
   * 좌표는 요소 왼쪽 위 모서리를 원점으로 하는 px 단위다.
   */
  readonly pinInfo: ElementPin[] = [
    {
      name: '12V',
      x: powerX(0) * mmToPix,
      y: powerY * mmToPix,
      signals: [{ type: 'power', signal: 'VCC' }],
    },
    {
      name: 'GND',
      x: powerX(1) * mmToPix,
      y: powerY * mmToPix,
      signals: [{ type: 'power', signal: 'GND' }],
    },
    {
      name: '5V',
      x: powerX(2) * mmToPix,
      y: powerY * mmToPix,
      signals: [{ type: 'power', signal: 'VCC', voltage: 5 }],
    },
    ...headerNames.map((name, index): ElementPin => ({
      name,
      x: headerX(index) * mmToPix,
      y: headerY * mmToPix,
      signals: [],
    })),
    { name: 'OUT1', x: outLeftX * mmToPix, y: outTopY * mmToPix, signals: [] },
    { name: 'OUT2', x: outLeftX * mmToPix, y: (outTopY + terminalPitch) * mmToPix, signals: [] },
    { name: 'OUT3', x: outRightX * mmToPix, y: outTopY * mmToPix, signals: [] },
    { name: 'OUT4', x: outRightX * mmToPix, y: (outTopY + terminalPitch) * mmToPix, signals: [] },
  ];

  // 나사 단자 한 칸. 파란 몸통에 나사 머리를 그린다.
  private renderScrew(x: number, y: number) {
    return svg`
      <circle cx="${x}" cy="${y}" r="1.9" fill="#d8d8d8" />
      <rect x="${x - 1.3}" y="${y - 0.2}" width="2.6" height=".4" fill="#6b6b6b" />
    `;
  }

  render() {
    const heatsinkFins = Array.from({ length: 7 }, (_, i) => 13.5 + i * 2.6);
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
          <rect width="${boardWidth}" height="${boardHeight}" rx="1" fill="${boardColor}" />
          <circle cx="2.5" cy="2.5" r="1.1" fill="#d9d9d9" />
          <circle cx="${boardWidth - 2.5}" cy="2.5" r="1.1" fill="#d9d9d9" />
          <circle cx="2.5" cy="${boardHeight - 2.5}" r="1.1" fill="#d9d9d9" />
          <circle cx="${boardWidth - 2.5}" cy="${boardHeight - 2.5}" r="1.1" fill="#d9d9d9" />

          <!-- 출력 나사 단자 OUT1·OUT2(왼쪽), OUT3·OUT4(오른쪽) -->
          <rect
            x="0.4"
            y="${outTopY - 3.2}"
            width="7.2"
            height="${terminalPitch + 6.4}"
            rx=".4"
            fill="${screwBlockColor}"
          />
          <rect
            x="${boardWidth - 7.6}"
            y="${outTopY - 3.2}"
            width="7.2"
            height="${terminalPitch + 6.4}"
            rx=".4"
            fill="${screwBlockColor}"
          />
          ${[0, 1].map(
            (i) => svg`
              ${this.renderScrew(outLeftX, outTopY + i * terminalPitch)}
              ${this.renderScrew(outRightX, outTopY + i * terminalPitch)}
            `,
          )}

          <!-- 방열판과 L298N IC -->
          <rect x="11.5" y="3" width="20" height="17" rx=".5" fill="#2a2a2a" />
          ${heatsinkFins.map(
            (x) => svg`<rect x="${x}" y="3.6" width="1.2" height="15.8" fill="#4a4a4a" />`,
          )}
          <rect x="12" y="22" width="19" height="7" rx=".4" fill="#1d1d1d" />
          <text
            x="${boardWidth / 2}"
            y="26.2"
            font-family="monospace"
            font-size="2.2"
            text-anchor="middle"
            fill="#9a9a9a"
          >
            L298N
          </text>

          <!-- 전원 LED와 5V 레귤레이터 -->
          <circle cx="${outLeftX + 6.5}" cy="23" r=".9" fill="#ff3b30" />
          <rect x="33" y="31.5" width="4" height="3" rx=".3" fill="#262626" />

          <!-- 전원 3핀 나사 단자 12V, GND, 5V -->
          <rect
            x="${powerX(0) - 3}"
            y="${powerY - 4.5}"
            width="${2 * terminalPitch + 6}"
            height="8.6"
            rx=".4"
            fill="${screwBlockColor}"
          />
          ${[0, 1, 2].map((i) => this.renderScrew(powerX(i), powerY - 0.5))}
          ${['12V', 'GND', '5V'].map(
            (name, i) => svg`
              <text
                x="${powerX(i)}"
                y="${powerY - 5.5}"
                font-family="monospace"
                font-size="1.2"
                text-anchor="middle"
                fill="#ffffff"
              >
                ${name}
              </text>
            `,
          )}

          <!-- ENA, IN1~IN4, ENB 핀 줄 -->
          ${headerNames.map(
            (name, i) => svg`
              <text
                x="${headerX(i)}"
                y="${headerY - 2.2}"
                font-family="monospace"
                font-size="1.1"
                text-anchor="middle"
                fill="#ffffff"
              >
                ${name}
              </text>
            `,
          )}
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
    'wokwi-l298n': L298nElement;
  }
}
