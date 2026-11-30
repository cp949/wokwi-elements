# Wokwi Elements

Web Components for Arduino and various electronic parts.

[![NPM Version](https://img.shields.io/npm/v/@wokwi/elements)](https://www.npmjs.com/package/@wokwi/elements)
[![Gitpod ready-to-code](https://img.shields.io/badge/Gitpod-ready--to--code-blue?logo=gitpod)](https://gitpod.io/#https://github.com/wokwi/wokwi-elements)

Check out [the component catalog](https://elements.wokwi.com).

Note: these elements only provide the presentation and display of the represented hardware. They do not provide the functional simulation code of the hardware. That is dependant on the application (simulator) that you wish to use these with, and thus up to you to create.

## Using Wokwi Elements

You can install the package with `npm` and then import it into your code:

```js
import '@wokwi/elements';
```

일부 부품만 사용하는 앱은 `@wokwi/elements/components/<부품 이름>`을 가져올 수 있습니다.
경로의 부품 이름은 태그에서 `wokwi-`를 뺀 이름입니다.

```js
import '@wokwi/elements/components/led';
import '@wokwi/elements/components/pushbutton';
```

각 경로는 해당 부품과 그 부품이 사용하는 모듈을 불러옵니다.
클래스가 필요하면 `import { LEDElement } from '@wokwi/elements/components/led'`처럼 가져옵니다.

이 패키지는 ESM만 배포하며 Node.js 22.12 이상이 필요합니다.
CommonJS 코드에서는 `const { LEDElement } = require('@wokwi/elements')`로 불러옵니다(Node.js의 `require(esm)` 지원).
1.x의 `dist/cjs` 경로는 제거되었습니다. `@wokwi/elements` 또는 `@wokwi/elements/dist/esm/...` 경로를 사용합니다.

Alternatively, you can load the Wokwi Elements bundle from unpkg's CDN:

```html
<script src="https://unpkg.com/@wokwi/elements@1.9.2/dist/wokwi-elements.bundle.js"></script>
```

다른 버전을 사용하려면 URL의 버전 번호를 변경합니다. [npm 버전 목록](https://www.npmjs.com/package/@wokwi/elements?activeTab=versions)

## Local development

To prepare for local development, clone this repo, and then install
the dependencies:

```sh
nvm install
nvm use
npm ci
```

로컬 개발 기준은 Node.js 24이며, CI는 Node.js 22·24·26에서 실행합니다.
`npm ci` 시 lefthook이 Git pre-commit 훅(ESLint, Prettier)을 자동 설치합니다. 설치하지 않으려면 `LEFTHOOK=0 npm ci`로 설치합니다.
배포용 파일을 생성하려면 `npm run build`를 실행합니다. `npm pack`과 `npm publish`도 패키징 전에 빌드합니다.

Then start storybook:

```
npm run storybook
```

This will open a local dev server at http://localhost:6006, where you
can interact with the elements and see your changes live, similar to
https://elements.wokwi.com.

## Tests

테스트는 Chromium에서 실행합니다. 처음 한 번 브라우저를 설치합니다.

```sh
npx playwright install chromium
```

| 명령                                    | 검사 내용                                                                         |
| --------------------------------------- | --------------------------------------------------------------------------------- |
| `npm test`                              | 모든 공개 부품의 렌더링·핀 정보, 주요 부품의 마우스·키보드 조작 (`src/*.spec.ts`) |
| `npm run test:visual:docker`            | 부품 기본 모습을 기준 이미지(`src/__screenshots__`)와 비교                        |
| `npm run build && npm run test:package` | 패키지 진입점, publint, 타입 해석(attw)                                           |
| `npm run build && npm run test:browser` | 배포용 IIFE 번들의 부품 등록과 렌더링                                             |

시각 테스트는 폰트에 따라 결과가 달라지므로 CI와 같은 Playwright Docker 이미지에서 실행합니다(Docker 필요).
부품 모습을 의도적으로 바꿨다면 `npm run test:visual:docker -- --update`로 기준 이미지를 갱신하고 함께 커밋합니다.

## Creating a new element

The easiest way to create a new element is to run the generator:

```
npm run new-element -- demo
```

This will generate a new element called `demo`. It will also
create a storybook file, so you will be able to see the new element
in storybook (see the "Local development" section above).

Note: updates the docstrings in the code will not be reflected
in Storybook's Docs tab unless you restart Storybook, or run the
following command manually and refresh the page:

```
npm run analyze-components
```

Check out the [Contributing Guide](CONTRIBUTING.md) for more details.

## Learn how to create elements

### Video tutorial

The [Membrane keypad element live-coding tutorial](https://www.youtube.com/watch?v=gh27icNatwA) walks
through the complete process behind creating an element: research, drawing, and writing the code /
stories.

### Blog posts

- [Recreating The Arduino Pushbutton Using SVG And &lt;lit-element&gt;](https://www.smashingmagazine.com/2020/01/recreating-arduino-pushbutton-svg/)
- [Turning Arduino OLED Display into a Web Component](https://blog.wokwi.com/making-an-arduino-ssd1306-lit-element/)

## License

Wokwi Elements are released under the [MIT license](LICENSE).
