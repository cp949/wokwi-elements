---
'@wokwi/elements': major
---

ESM 전용 패키지로 바꿨습니다.

- CommonJS 산출물 `dist/cjs`를 제거했습니다. `dist/cjs/...` 경로를 직접 불러오던 코드는 패키지 이름(`@wokwi/elements`)이나 `@wokwi/elements/components/<이름>` 경로로 바꿔야 합니다.
- Node.js 22.12 이상이 필요합니다. 이 버전부터 CommonJS 코드의 `require('@wokwi/elements')`가 별도 옵션 없이 동작합니다.
- React 19에서 `wokwi-*` JSX 태그의 타입이 적용되지 않던 문제를 고쳤습니다. 부품 태그는 `HTMLElementTagNameMap`에도 선언됩니다.
- Custom Elements Manifest를 `@wokwi/elements/custom-elements.json`으로 제공합니다.
