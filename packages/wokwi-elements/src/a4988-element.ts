import { html, LitElement, svg } from 'lit';
import { customElement } from 'lit/decorators.js';
import type { ElementPin } from './pin.js';
import { mmToPix } from './utils/units.js';

// 그림 치수(mm). Pololu A4988 캐리어(0.8인치 x 0.6인치)를 참고한 근사 치수다.
// 핀 간격 2.54mm는 규격 값이고 나머지는 근사다.
const boardWidth = 20.32;
const boardHeight = 15.24;
const pitch = 2.54;

// 핀 두 줄은 가로로 놓는다. 위 줄과 아래 줄은 12.7mm(0.5인치) 떨어져 있고 기판 가장자리에서 1.27mm 안쪽이다.
const rowSpacing = 12.7;
const edgeMargin = (boardHeight - rowSpacing) / 2;
const topY = edgeMargin;
const bottomY = edgeMargin + rowSpacing;
const pinX = (index: number) => edgeMargin + index * pitch;

const topNames = ['EN', 'MS1', 'MS2', 'MS3', 'RST', 'SLP', 'STEP', 'DIR'];
const bottomNames = ['VMOT', 'GND', '2B', '2A', '1A', '1B', 'VDD', 'GND.2'];

// 핀 이름이 기판에 인쇄된 모양. 두 번째 GND는 같은 글자로 찍힌다.
const label = (name: string) => (name === 'GND.2' ? 'GND' : name);

const boardColor = '#1b1b1d';

/**
 * A4988 스테퍼 모터 드라이버 캐리어 보드.
 *
 * 핀은 2.54mm 간격 두 줄이다. 왼쪽에서 오른쪽으로 위 줄은 `EN`, `MS1`, `MS2`, `MS3`, `RST`, `SLP`, `STEP`, `DIR`이다.
 * 아래 줄은 `VMOT`, `GND`, `2B`, `2A`, `1A`, `1B`, `VDD`, `GND.2`다.
 * 아래 줄의 `GND.2`는 두 번째 `GND` 핀이고 기판에는 `GND`로 인쇄된다.
 *
 * Pololu 제품 페이지(1182번)의 핀 그림과 대조했다.
 * 그림은 핀 이름이 인쇄된 면의 세로 두 열이다.
 * 이 그림을 반시계 방향으로 90도 돌린 배치가 위의 두 줄이고, 열별 핀 순서는 그림과 같다.
 * 두 줄 사이 간격은 그림 비율로 재면 0.5인치(12.7mm)다. 제품 페이지에 숫자로 적혀 있지는 않다.
 *
 * `VMOT`와 `VDD`는 전원(`VCC`), `GND`와 `GND.2`는 접지(`GND`) 신호다.
 * 나머지 핀은 신호가 없다.
 */
@customElement('wokwi-a4988')
export class A4988Element extends LitElement {
  /**
   * 핀 목록. 순서는 `EN`, `MS1`, `MS2`, `MS3`, `RST`, `SLP`, `STEP`, `DIR`, `VMOT`, `GND`, `1A`, `1B`, `2A`, `2B`, `VDD`, `GND.2`다.
   * 좌표는 요소 왼쪽 위 모서리를 원점으로 하는 px 단위다.
   */
  readonly pinInfo: ElementPin[] = [
    ...topNames.map((name, index): ElementPin => ({
      name,
      x: pinX(index) * mmToPix,
      y: topY * mmToPix,
      signals: [],
    })),
    {
      name: 'VMOT',
      x: pinX(0) * mmToPix,
      y: bottomY * mmToPix,
      signals: [{ type: 'power', signal: 'VCC' }],
    },
    {
      name: 'GND',
      x: pinX(1) * mmToPix,
      y: bottomY * mmToPix,
      signals: [{ type: 'power', signal: 'GND' }],
    },
    { name: '1A', x: pinX(4) * mmToPix, y: bottomY * mmToPix, signals: [] },
    { name: '1B', x: pinX(5) * mmToPix, y: bottomY * mmToPix, signals: [] },
    { name: '2A', x: pinX(3) * mmToPix, y: bottomY * mmToPix, signals: [] },
    { name: '2B', x: pinX(2) * mmToPix, y: bottomY * mmToPix, signals: [] },
    {
      name: 'VDD',
      x: pinX(6) * mmToPix,
      y: bottomY * mmToPix,
      signals: [{ type: 'power', signal: 'VCC' }],
    },
    {
      name: 'GND.2',
      x: pinX(7) * mmToPix,
      y: bottomY * mmToPix,
      signals: [{ type: 'power', signal: 'GND' }],
    },
  ];

  // 핀 이름 글자. 위 줄은 핀 아래에, 아래 줄은 핀 위에 쓴다.
  private renderLabels(names: string[], y: number) {
    return names.map(
      (name, i) => svg`
        <text
          x="${pinX(i)}"
          y="${y}"
          font-family="monospace"
          font-size="1.1"
          text-anchor="middle"
          fill="#ffffff"
        >
          ${label(name)}
        </text>
      `,
    );
  }

  render() {
    const heatsinkFins = Array.from({ length: 6 }, (_, i) => 6.9 + i * 1.1);
    return html`
      <svg
        width="${boardWidth}mm"
        height="${boardHeight}mm"
        version="1.1"
        viewBox="0 0 ${boardWidth * mmToPix} ${boardHeight * mmToPix}"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g transform="scale(${mmToPix})">
          <!-- 검은 기판 -->
          <rect width="${boardWidth}" height="${boardHeight}" rx=".5" fill="${boardColor}" />

          <!-- A4988 IC와 방열판 -->
          <rect x="6.4" y="4.6" width="7" height="6" rx=".3" fill="#9aa0a6" />
          ${heatsinkFins.map(
            (x) => svg`<rect x="${x}" y="5" width=".6" height="5.2" fill="#c9ced3" />`,
          )}

          <!-- 전류를 조절하는 트림포트 -->
          <circle cx="16.4" cy="7.6" r="1.7" fill="#c8a24a" />
          <circle cx="16.4" cy="7.6" r="1" fill="#8a6a1e" />
          <rect x="15.6" y="7.4" width="1.6" height=".4" fill="#2a2a2a" />

          <!-- 핀 이름 -->
          ${this.renderLabels(topNames, topY + 2.4)}
          ${this.renderLabels(bottomNames, bottomY - 1.6)}

          <!-- 핀 구멍 -->
          ${topNames.map((_, i) => svg`<circle cx="${pinX(i)}" cy="${topY}" r=".6" fill="#e6c25a" />`)}
          ${bottomNames.map(
            (_, i) => svg`<circle cx="${pinX(i)}" cy="${bottomY}" r=".6" fill="#e6c25a" />`,
          )}
        </g>
      </svg>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'wokwi-a4988': A4988Element;
  }
}
