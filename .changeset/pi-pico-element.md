---
'@cp949/wokwi-elements': minor
---

`wokwi-pi-pico` 요소를 더한다.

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
