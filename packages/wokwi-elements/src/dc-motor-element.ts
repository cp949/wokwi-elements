import { html, LitElement, svg } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import type { ElementPin } from './pin.js';
import { mmToPix } from './utils/units.js';

// 그림 치수(mm). 시판 소형 DC 모터(지름 약 24mm 원통형 캔)를 참고한 근사 치수다. 단자 간격 2.54mm만 규격 값이다.
const width = 30;
const height = 40;
const pitch = 2.54;
const bodyRadius = 12;
const centerX = width / 2;
const centerY = 15;

// 두 단자는 아래쪽 가장자리 안쪽에 둔다.
const pinY = 36;
const pinX = (index: number) => centerX + (index - 0.5) * pitch;

// 선 색은 핀 순서(1, 2)와 같다. 이 순서는 외부 연결 코드가 쓰는 계약이다.
const wires = [
  { name: '1', color: 'red', fill: '#e5231b' },
  { name: '2', color: 'black', fill: '#2b2b2b' },
];

const canColor = '#b9bec4';
const shaftColor = '#d9dde1';

/**
 * 원통형 DC 모터.
 *
 * 금속 캔 한가운데에서 축이 나오며, 축 끝에는 평평한 면(D 축)이 있다.
 * 몸통에서 나온 두 선(빨강, 검정)이 핀 `1`, `2`로 모인다. 핀 간격은 2.54mm다.
 * `angle`로 축의 회전 각도를 정한다.
 */
@customElement('wokwi-dc-motor')
export class DcMotorElement extends LitElement {
  /**
   * 축이 시계 방향으로 돌아간 각도(도). 0이면 평평한 면이 오른쪽을 본다.
   */
  @property({ type: Number }) angle = 0;

  /**
   * 핀 목록. 순서는 `1`, `2`이며 선 색 순서(빨강, 검정)와 같다.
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
    // 선은 캔 아래쪽 단자에서 나와 핀 끝으로 모인다.
    const startX = centerX + (index - 0.5) * 6;
    const startY = centerY + bodyRadius - 1;
    const endX = pinX(index);
    return svg`
      <path
        d="M ${startX} ${startY} C ${startX} ${startY + 5}, ${endX} ${pinY - 6}, ${endX} ${pinY}"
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
          <!-- 금속 캔 -->
          <circle
            cx="${centerX}"
            cy="${centerY}"
            r="${bodyRadius}"
            fill="${canColor}"
            stroke="#7d848b"
            stroke-width=".4"
          />
          <circle
            cx="${centerX}"
            cy="${centerY}"
            r="${bodyRadius - 1.8}"
            fill="none"
            stroke="#9aa0a6"
            stroke-width=".3"
          />
          <!-- 캔 위쪽 고정용 홈 두 개 -->
          <circle cx="${centerX - 7.5}" cy="${centerY - 6}" r=".8" fill="#6c737a" />
          <circle cx="${centerX + 7.5}" cy="${centerY - 6}" r=".8" fill="#6c737a" />

          <!-- 선 2가닥 -->
          ${wires.map((_, i) => this.renderWire(i))}

          <!-- 2핀 단자 -->
          <rect
            x="${pinX(0) - 1.7}"
            y="${pinY - 1.8}"
            width="${pitch + 3.4}"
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
    'wokwi-dc-motor': DcMotorElement;
  }
}
