---
'@cp949/wokwi-elements': minor
---

`wokwi-pi-pico`에 보드 LED(GP25)를 켜는 `led` 속성을 더한다.

외부 계약:

- `led`는 boolean 프로퍼티이고 같은 이름의 속성이다. 기본값은 `false`다.
- `true`면 보드 LED를 밝은 초록으로 그리고 빛을 번지게 그린다.
- 핀 값을 `led`에 넣는 일은 쓰는 쪽이 맡는다.
