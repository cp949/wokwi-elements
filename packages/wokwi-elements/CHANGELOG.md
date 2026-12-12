# @cp949/wokwi-elements

## 2.5.1

### Patch Changes

- c5c85eb: `wokwi-pi-pico`의 켜진 보드 LED를 초록 보드 위에서 잘 보이게 더 크고 밝게 그린다.

## 2.5.0

### Minor Changes

- 73b83bb: `wokwi-pi-pico`에 보드 LED(GP25)를 켜는 `led` 속성을 더한다.

  외부 계약:

  - `led`는 boolean 프로퍼티이고 같은 이름의 속성이다. 기본값은 `false`다.
  - `true`면 보드 LED를 밝은 초록으로 그리고 빛을 번지게 그린다.
  - 핀 값을 `led`에 넣는 일은 쓰는 쪽이 맡는다.

## 2.4.0

### Minor Changes

- 9b5172d: `wokwi-pi-pico` 요소를 더한다.

  외부 계약:

  - 태그는 `wokwi-pi-pico`다.
  - 핀 이름은 40개다.
    - `GP0`~`GP22`, `GP26`~`GP28`.
    - `VBUS`, `VSYS`, `3V3`, `3V3_EN`, `ADC_VREF`, `RUN`.
    - `AGND`.
    - `GND.1`~`GND.7`.
  - `GND.n`은 물리 핀 번호 순서로 3, 8, 13, 18, 23, 28, 38번 핀에 대응한다.
  - 가로 배치이고 USB 커넥터는 왼쪽이다.
  - 위 줄은 왼쪽에서 오른쪽으로 물리 핀 40번에서 21번 순서다.
  - 아래 줄은 왼쪽에서 오른쪽으로 물리 핀 1번에서 20번 순서다.
  - 핀 간격은 9.6 px이다.
  - 그림 크기는 51mm x 21mm이고 viewBox는 `0 0 192.76 79.37`이다.
  - `pinInfo`의 `number`는 물리 핀 번호(1~40)다.
  - `pinInfo`의 `signals`는 핀 종류에 따라 다르다.
    - GPIO는 `pwm`을 갖고, 그 핀이 낼 수 있는 I2C·SPI·UART·ADC 기능을 더한다.
    - `VBUS`는 5V 전원이다.
    - `3V3`는 3.3V 전원이다.
    - `GND.n`과 `AGND`는 GND다.
    - `VSYS`, `3V3_EN`, `ADC_VREF`, `RUN`은 빈 목록이다.

## 2.3.1

### Patch Changes

- a47876f: `wokwi-arduino-mega`의 PCB 기본 색을 중국산 변형의 파랑(`#2b6b99`)에서 정품 Mega 2560 R3의 청록(`#0e8a8b`)으로 바꾼다. 요소 크기, 핀, 속성은 그대로다.
- d91259e: `wokwi-arduino-nano`의 PCB 기본 색과 이에 맞춘 라벨 글자 색을 `#1b7e84`에서 `#0e8a8b`로 바꾼다. uno, mega와 같은 청록이다. 요소 크기, 핀, 속성은 그대로다.
- a71e60b: `wokwi-arduino-uno`의 PCB 기본 색을 중국산 변형의 파랑(`#2b6b99`)에서 정품 Uno R3의 청록(`#0e8a8b`)으로 바꾼다. 요소 크기, 핀, 속성은 그대로다.

## 2.3.0

### Minor Changes

- 3c47bcc: A4988 스테퍼 드라이버 모듈(`wokwi-a4988`) 요소를 더한다.

## 2.2.0

### Minor Changes

- cf60786: L298N 모터 드라이버 모듈(`wokwi-l298n`)과 DC 모터(`wokwi-dc-motor`) 요소를 더한다.

## 2.1.0

### Minor Changes

- 3a969ee: `lit`을 `dependencies`에서 `peerDependencies`(`^3.0.0`)로 옮깁니다. 소비자 프로젝트와 이 패키지가 같은 `lit` 인스턴스를 쓰게 하려는 변경입니다.

  옮길 때 다음을 확인합니다.

  - npm 7 이상과 pnpm은 peer 의존성을 자동으로 설치합니다. 그 외 패키지 관리자(Yarn 등)를 쓰거나 자동 설치를 끈 경우에는 `lit`을 직접 설치합니다.
  - 소비자가 이미 `lit` 3.x를 쓰면 바꿀 것이 없습니다.
  - `dist/wokwi-elements.bundle.min.js`는 `lit`을 포함하므로 영향이 없습니다.

- 394821d: ULN2003 드라이버 모듈(`wokwi-uln2003`)과 28BYJ-48 스테퍼 모터(`wokwi-28byj-48`) 요소를 더한다.

## 2.0.1

### Patch Changes

- 500d47e: 패키지 `README.md`를 한국어로 다시 썼습니다. 코드는 바뀌지 않았습니다.

## 2.0.0

### Major Changes

- ffd89c1: [wokwi/wokwi-elements](https://github.com/wokwi/wokwi-elements)의 `@wokwi/elements` 1.9.2에서 갈라진 `@cp949/wokwi-elements`의 첫 버전입니다.

  `@wokwi/elements`에서 옮길 때 다음을 확인합니다.

  - 의존성과 import 경로의 패키지 이름을 `@cp949/wokwi-elements`로 바꿉니다. `wokwi-*` 태그 이름이 같으므로 두 패키지를 한 화면에서 함께 불러오면 안 됩니다.
  - ESM만 배포합니다. CommonJS 산출물 `dist/cjs`는 없습니다. `dist/cjs/...` 경로를 불러오던 코드는 패키지 이름이나 `@cp949/wokwi-elements/components/<이름>` 경로로 바꿉니다.
  - Node.js 22.12 이상이 필요합니다. 이 버전부터 CommonJS 코드의 `require('@cp949/wokwi-elements')`가 별도 옵션 없이 동작합니다.
  - React 19에서 `wokwi-*` JSX 태그의 타입이 적용되지 않던 문제를 고쳤습니다. 부품 태그는 `HTMLElementTagNameMap`에도 선언됩니다.
  - `wokwi-*` JSX 태그는 React 19 이상만 지원합니다. `@types/react` 의존 범위를 `>=19`로 올리고, 18 이하용 전역 `JSX` 타입 선언을 지웠습니다.
  - Custom Elements Manifest를 `@cp949/wokwi-elements/custom-elements.json`으로 제공합니다.
