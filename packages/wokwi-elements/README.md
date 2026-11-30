# Wokwi Elements

Web Components for Arduino and various electronic parts.

[wokwi/wokwi-elements](https://github.com/wokwi/wokwi-elements)의 `@wokwi/elements` 1.9.2에서 갈라진 fork입니다. 패키지 이름은 `@cp949/wokwi-elements`이며, **아직 npm에 게시하지 않았습니다.** 아래의 설치와 CDN 예시는 게시한 뒤에 동작합니다.

Check out [the component catalog](https://elements.wokwi.com) of the original project.

Note: these elements only provide the presentation and display of the represented hardware. They do not provide the functional simulation code of the hardware. That is dependant on the application (simulator) that you wish to use these with, and thus up to you to create.

## Using Wokwi Elements

You can install the package with `npm` or `pnpm` and then import it into your code:

```js
import '@cp949/wokwi-elements';
```

일부 부품만 사용하는 앱은 `@cp949/wokwi-elements/components/<부품 이름>`을 가져올 수 있습니다.
경로의 부품 이름은 태그에서 `wokwi-`를 뺀 이름입니다.

```js
import '@cp949/wokwi-elements/components/led';
import '@cp949/wokwi-elements/components/pushbutton';
```

각 경로는 해당 부품과 그 부품이 사용하는 모듈을 불러옵니다.
클래스가 필요하면 `import { LEDElement } from '@cp949/wokwi-elements/components/led'`처럼 가져옵니다.

이 패키지는 ESM만 배포하며 Node.js 22.12 이상이 필요합니다.
CommonJS 코드에서는 `const { LEDElement } = require('@cp949/wokwi-elements')`로 불러옵니다(Node.js의 `require(esm)` 지원).
원본 1.x의 `dist/cjs` 경로는 없습니다. `@cp949/wokwi-elements` 또는 `@cp949/wokwi-elements/dist/esm/...` 경로를 사용합니다.

React에서 `wokwi-*` JSX 태그를 쓰려면 React 19 이상이 필요합니다.
React 18.3.1에서는 `value={false}`가 문자열 `"false"`로 전달되어 `wokwi-led`가 켜짐으로 처리하고, `onbutton-press` 핸들러가 호출되지 않습니다.
React를 쓰지 않는 프로젝트에는 이 조건이 적용되지 않습니다.

`@wokwi/elements`에서 옮길 때는 의존성을 완전히 교체합니다. `wokwi-*` 태그 이름이 같아, 두 패키지를 한 화면에서 함께 불러오면 커스텀 요소 등록이 충돌합니다.

Alternatively, you can load the Wokwi Elements bundle from unpkg's CDN:

```html
<script src="https://unpkg.com/@cp949/wokwi-elements@2.0.0/dist/wokwi-elements.bundle.js"></script>
```

다른 버전을 사용하려면 URL의 버전 번호를 변경합니다. [npm 버전 목록](https://www.npmjs.com/package/@cp949/wokwi-elements?activeTab=versions)

## 개발

저장소 구조, 개발 방법, 릴리스 절차는 [저장소 README](https://github.com/cp949/wokwi-elements#readme)를 참고합니다.

## License

Wokwi Elements are released under the [MIT license](LICENSE).
