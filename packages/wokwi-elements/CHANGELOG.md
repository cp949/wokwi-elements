# @cp949/wokwi-elements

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
