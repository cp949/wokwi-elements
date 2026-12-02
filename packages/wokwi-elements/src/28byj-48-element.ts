import { html, LitElement, svg } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import type { ElementPin } from './pin.js';
import { mmToPix } from './utils/units.js';

// 그림 치수(mm). 시판 28BYJ-48의 지름 28mm 원형 몸통과 귀 사이 35mm 간격에 맞춘다.
const width = 42;
const height = 43;
const pitch = 2.54;
const bodyRadius = 14;
const centerX = width / 2;
const centerY = 15;
const earOffset = 17.5;

// 커넥터 핀 줄은 아래쪽 가장자리 안쪽에 둔다.
const pinY = 39;
const pinX = (index: number) => centerX + (index - 2) * pitch;

// 선 색은 핀 순서(1~5)와 같다. 이 순서는 외부 연결 코드가 쓰는 계약이다.
const wires = [
  { name: '1', color: 'blue', fill: '#1e66f5' },
  { name: '2', color: 'pink', fill: '#ff8fc8' },
  { name: '3', color: 'yellow', fill: '#f5d90a' },
  { name: '4', color: 'orange', fill: '#ff8c1a' },
  { name: '5', color: 'red', fill: '#e5231b' },
];

const metalColor = '#b9bec4';
const shaftColor = '#d9dde1';

/**
 * 28BYJ-48 단극성 스테퍼 모터.
 *
 * 지름 28mm 금속 몸통에 장착 귀 두 개, 평평한 면이 있는 축(D 축)이 있다.
 * 몸통에서 나온 5선(파랑, 분홍, 노랑, 주황, 빨강)이 핀 `1`~`5`로 모인다. 핀 간격은 2.54mm다.
 * `angle`로 축의 회전 각도를 정한다.
 */
@customElement('wokwi-28byj-48')
export class Byj48Element extends LitElement {
  /**
   * 축이 시계 방향으로 돌아간 각도(도). 0이면 평평한 면이 오른쪽을 본다.
   */
  @property({ type: Number }) angle = 0;

  /**
   * 핀 목록. 순서는 `1`~`5`이며 선 색 순서(파랑, 분홍, 노랑, 주황, 빨강)와 같다.
   * 좌표는 요소 왼쪽 위 모서리를 원점으로 하는 px 단위다.
   */
  readonly pinInfo: ElementPin[] = wires.map(({ name, color }, index): ElementPin => ({
    name,
    x: pinX(index) * mmToPix,
    y: pinY * mmToPix,
    signals: [],
    description: `${color} wire`,
  }));

  private renderWire(index: number) {
    const { fill } = wires[index];
    // 선은 몸통 아래쪽에서 모여 나와 핀 끝으로 퍼진다.
    const startX = centerX + (index - 2) * 1.2;
    const startY = centerY + bodyRadius - 1;
    const endX = pinX(index);
    return svg`
      <path
        d="M ${startX} ${startY} C ${startX} ${startY + 6}, ${endX} ${pinY - 7}, ${endX} ${pinY}"
        fill="none"
        stroke="${fill}"
        stroke-width="1.1"
        stroke-linecap="round"
      />
    `;
  }

  render() {
    const angle = Number(this.angle) || 0;
    return html`
      <svg
        width="${width}mm"
        height="${height}mm"
        version="1.1"
        viewBox="0 0 ${width * mmToPix} ${height * mmToPix}"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g transform="scale(${mmToPix})">
          <!-- 장착 귀 -->
          ${[-1, 1].map(
            (side) => svg`
              <g>
                <rect
                  x="${centerX + side * earOffset - 3.5}"
                  y="${centerY - 3.5}"
                  width="7"
                  height="7"
                  rx="3.5"
                  fill="${metalColor}"
                  stroke="#7d848b"
                  stroke-width=".3"
                />
                <circle cx="${centerX + side * earOffset}" cy="${centerY}" r="2" fill="#ffffff" />
              </g>
            `,
          )}

          <!-- 금속 몸통 -->
          <circle
            cx="${centerX}"
            cy="${centerY}"
            r="${bodyRadius}"
            fill="${metalColor}"
            stroke="#7d848b"
            stroke-width=".4"
          />
          <circle
            cx="${centerX}"
            cy="${centerY}"
            r="${bodyRadius - 1.6}"
            fill="none"
            stroke="#9aa0a6"
            stroke-width=".3"
          />

          <!-- 선 5가닥 -->
          ${wires.map((_, i) => this.renderWire(i))}

          <!-- 5핀 커넥터 -->
          <rect
            x="${pinX(0) - 1.7}"
            y="${pinY - 1.8}"
            width="${4 * pitch + 3.4}"
            height="3.6"
            rx=".4"
            fill="#f2f2f2"
            stroke="#c8c8c8"
            stroke-width=".2"
          />
          ${wires.map(
            ({ fill }, i) => svg`
              <circle cx="${pinX(i)}" cy="${pinY}" r=".7" fill="#222" />
              <circle cx="${pinX(i)}" cy="${pinY}" r=".35" fill="${fill}" />
            `,
          )}

          <!-- 축 받침과 회전하는 D 축 -->
          <circle
            cx="${centerX}"
            cy="${centerY}"
            r="4.5"
            fill="#8d949b"
            stroke="#6c737a"
            stroke-width=".3"
          />
          <g transform="translate(${centerX} ${centerY}) rotate(${angle})">
            <path
              d="M 1.5 -2 A 2.5 2.5 0 1 0 1.5 2 Z"
              fill="${shaftColor}"
              stroke="#8d949b"
              stroke-width=".25"
            />
          </g>
        </g>
      </svg>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'wokwi-28byj-48': Byj48Element;
  }
}
