# @cp949/wokwi-elements

Arduino 보드와 전자 부품을 그리는 Web Components 라이브러리다. 특정 프레임워크 없이 `wokwi-*` HTML 태그로 사용한다.

부품은 하드웨어의 모습과 조작만 담당한다. 회로 동작을 시뮬레이션하지 않으므로, 시뮬레이션은 이 라이브러리를 쓰는 애플리케이션이 구현한다.

## 지원 범위

| 대상    | 범위                                   |
| ------- | -------------------------------------- |
| 모듈    | ESM만 배포한다                         |
| Node.js | 22.12 이상                             |
| React   | JSX 태그를 쓰는 경우에만 필요. 19 이상 |

CommonJS 코드에서는 Node.js의 `require(esm)` 지원으로 `require('@cp949/wokwi-elements')`를 쓴다.

## 설치

```sh
npm install @cp949/wokwi-elements lit
```

```sh
pnpm add @cp949/wokwi-elements lit
```

`lit`은 peer 의존성이다. 앱과 이 패키지가 `lit` 인스턴스를 하나만 쓰도록 앱이 직접 설치한다. 번들 파일(CDN)을 쓰면 `lit`이 필요 없다.

## 사용법

### 번들러

패키지를 가져오면 모든 부품이 등록된다. 이후 HTML에서 태그를 바로 쓴다.

```js
import '@cp949/wokwi-elements';
```

일부 부품만 쓰면 부품별 경로를 가져온다. 경로의 이름은 태그에서 `wokwi-`를 뺀 이름이다.

```js
import '@cp949/wokwi-elements/components/led';
import '@cp949/wokwi-elements/components/pushbutton';
```

클래스도 같은 경로에서 가져온다.

```ts
import { LEDElement } from '@cp949/wokwi-elements/components/led';
```

### CDN

빌드 도구 없이 쓸 때는 번들 파일을 불러온다. 아래 예는 버튼을 누르는 동안 LED를 켠다.

```html
<wokwi-led color="red" label="LED"></wokwi-led>
<wokwi-pushbutton color="green"></wokwi-pushbutton>

<script src="https://unpkg.com/@cp949/wokwi-elements/dist/wokwi-elements.bundle.min.js"></script>
<script>
  const led = document.querySelector('wokwi-led');
  const button = document.querySelector('wokwi-pushbutton');

  button.addEventListener('button-press', () => (led.value = true));
  button.addEventListener('button-release', () => (led.value = false));
</script>
```

위 URL은 최신 버전을 불러온다. 서비스에 적용할 때는 `@cp949/wokwi-elements@<버전>` 형태로 버전을 고정한다. 버전은 [npm 버전 목록](https://www.npmjs.com/package/@cp949/wokwi-elements?activeTab=versions)에서 확인한다.

### 속성과 프로퍼티

- HTML attribute 이름은 따로 정하지 않은 한 프로퍼티 이름을 소문자로 바꾼 것이다. 예: `hornColor`의 attribute는 `horncolor`다.
- 켜짐·꺼짐 값은 JavaScript 프로퍼티로 설정한다.
- `wokwi-led`의 `value`처럼 attribute 문자열이 그대로 값이 되는 프로퍼티가 있다. 이 경우 `value="false"`는 켜짐이고, 값 없는 `value`는 꺼짐이다.

### React

React 19 이상에서는 `wokwi-*` 태그를 JSX에서 쓴다. JSX 타입 선언은 패키지 루트를 가져오면 함께 적용된다.

```tsx
import '@cp949/wokwi-elements';

export function Switchable({ on, onPress }: { on: boolean; onPress: () => void }) {
  return (
    <>
      <wokwi-led color="green" value={on} />
      <wokwi-pushbutton color="blue" onbutton-press={onPress} />
    </>
  );
}
```

React 18 이하는 지원하지 않는다. 값을 문자열 attribute로 전달해 `value={false}`인 `wokwi-led`가 켜지고, `onbutton-press` 핸들러가 호출되지 않는다.

## 핀 정보

배선을 그릴 때는 부품의 `pinInfo` 프로퍼티를 읽는다.

```js
const led = document.querySelector('wokwi-led');

for (const pin of led.pinInfo) {
  console.log(pin.name, pin.x, pin.y, pin.signals);
}
```

| 필드           | 뜻                                                               |
| -------------- | ---------------------------------------------------------------- |
| `name`         | 핀 이름. 내부에서 연결된 핀은 `GND.1`, `GND.2`처럼 앞부분이 같다 |
| `x`, `y`       | 부품의 원점을 기준으로 한 좌표                                   |
| `signals`      | 핀의 신호 종류. `i2c`, `spi`, `usart`, `power`, `pwm`, `analog`  |
| `number`       | 번호가 있는 부품의 핀 번호. 1부터 시작하며 없을 수 있다          |
| `description`  | 핀 설명. 없을 수 있다                                            |
| `noBreadboard` | 브레드보드에 연결할 수 없는 핀이면 `true`. 없을 수 있다          |

타입은 `import type { ElementPin, PinSignalInfo } from '@cp949/wokwi-elements'`로 가져온다.

속성에 따라 핀 좌표나 구성이 바뀌는 부품은 `pininfo-change` 이벤트를 보낸다. 이 이벤트를 받으면 `pinInfo`를 다시 읽는다. 예: `wokwi-led`의 `flip`을 바꾸면 두 핀의 좌표가 바뀐다.

## 이벤트

| 이벤트                           | 발생 시점                | 부품                                                                                                                              |
| -------------------------------- | ------------------------ | --------------------------------------------------------------------------------------------------------------------------------- |
| `button-press`, `button-release` | 버튼을 누르거나 뗄 때    | `pushbutton`, `pushbutton-6mm`, `membrane-keypad`, `ir-remote`, `analog-joystick`, `ky-040`, 일부 보드                            |
| `input`                          | 조작으로 값이 바뀔 때    | `potentiometer`, `slide-potentiometer`, `slide-switch`, `analog-joystick`                                                         |
| `switch-change`                  | 스위치를 바꿀 때         | `dip-switch-8`                                                                                                                    |
| `rotate-cw`, `rotate-ccw`        | 시계·반시계 방향 회전 때 | `ky-040`                                                                                                                          |
| `dial-start`, `dial`, `dial-end` | 다이얼을 돌리는 동안     | `rotary-dialer`                                                                                                                   |
| `canvas-ready`                   | 화면 캔버스가 준비될 때  | `ili9341`                                                                                                                         |
| `pininfo-change`                 | 핀 정보가 바뀔 때        | `7segment`, `lcd1602`, `lcd2004`, `led`, `led-ring`, `membrane-keypad`, `neopixel-matrix`, `slide-potentiometer`, `stepper-motor` |

표의 부품 이름 앞에는 `wokwi-`를 붙인다. 버튼 이벤트를 보내는 보드는 `arduino-uno`, `arduino-nano`, `arduino-mega`, `franzininho`다.

## 부품 목록

### 보드

- `wokwi-arduino-uno`
- `wokwi-arduino-nano`
- `wokwi-arduino-mega`
- `wokwi-esp32-devkit-v1`
- `wokwi-nano-rp2040-connect`
- `wokwi-pi-pico`
- `wokwi-franzininho`

### 입력

- `wokwi-pushbutton`
- `wokwi-pushbutton-6mm`
- `wokwi-slide-switch`
- `wokwi-dip-switch-8`
- `wokwi-tilt-switch`
- `wokwi-potentiometer`
- `wokwi-slide-potentiometer`
- `wokwi-analog-joystick`
- `wokwi-ky-040`
- `wokwi-rotary-dialer`
- `wokwi-membrane-keypad`
- `wokwi-ir-remote`

### 표시와 조명

- `wokwi-led`
- `wokwi-rgb-led`
- `wokwi-led-bar-graph`
- `wokwi-led-ring`
- `wokwi-neopixel`
- `wokwi-neopixel-matrix`
- `wokwi-7segment`
- `wokwi-lcd1602`
- `wokwi-lcd2004`
- `wokwi-ssd1306`
- `wokwi-ili9341`

### 센서

- `wokwi-dht22`
- `wokwi-ntc-temperature-sensor`
- `wokwi-photoresistor-sensor`
- `wokwi-pir-motion-sensor`
- `wokwi-hc-sr04`
- `wokwi-mpu6050`
- `wokwi-gas-sensor`
- `wokwi-flame-sensor`
- `wokwi-heart-beat-sensor`
- `wokwi-big-sound-sensor`
- `wokwi-small-sound-sensor`
- `wokwi-ir-receiver`
- `wokwi-hx711`

### 구동기와 기타

- `wokwi-servo`
- `wokwi-28byj-48`
- `wokwi-uln2003`
- `wokwi-l298n`
- `wokwi-dc-motor`
- `wokwi-a4988`
- `wokwi-stepper-motor`
- `wokwi-biaxial-stepper`
- `wokwi-buzzer`
- `wokwi-ks2e-m-dc5`
- `wokwi-resistor`
- `wokwi-ds1307`
- `wokwi-microsd-card`

각 부품의 속성 목록은 Custom Elements Manifest인 `@cp949/wokwi-elements/custom-elements.json`에 있다.

## @wokwi/elements에서 옮기기

1. 의존성을 `@cp949/wokwi-elements`로 교체한다.
2. import 경로의 패키지 이름을 바꾼다.
3. `dist/cjs` 경로를 쓰던 코드는 패키지 이름이나 `@cp949/wokwi-elements/components/<부품 이름>`으로 바꾼다.

두 패키지는 같은 `wokwi-*` 태그 이름을 쓴다. 한 화면에서 함께 불러오면 커스텀 요소 등록이 충돌하므로 의존성을 완전히 교체한다.

## 개발

저장소 구조, 개발 방법, 릴리스 절차는 [저장소 README](https://github.com/cp949/wokwi-elements#readme)를 참고한다.

## 라이선스

[MIT](https://github.com/cp949/wokwi-elements/blob/main/LICENSE)

## 원본 프로젝트

이 라이브러리는 [wokwi/wokwi-elements](https://github.com/wokwi/wokwi-elements)(`@wokwi/elements`)의 fork다. 원본의 부품 카탈로그는 [elements.wokwi.com](https://elements.wokwi.com)에서 볼 수 있다. 원본 카탈로그의 내용은 이 패키지와 다를 수 있다.
