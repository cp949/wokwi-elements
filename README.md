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

Node.js에서는 `import { LEDElement } from '@wokwi/elements'`와
`const { LEDElement } = require('@wokwi/elements')`를 모두 사용할 수 있습니다.
Node.js에서는 루트 `import`와 `require`, `@wokwi/elements/dist/esm` 하위 경로가 같은 부품 클래스를 공유합니다.
브라우저 번들러는 ESM 산출물을 사용합니다.
Node.js에서 파일 경로나 `file:` URL로 ESM 산출물을 직접 불러오면 `exports`를 우회하므로,
같은 프로세스에서 패키지 루트와 함께 불러올 때 커스텀 요소 등록이 충돌합니다.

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
Git pre-commit 훅을 활성화하려면 설치 후 `npm run hooks:install`을 실행합니다.
배포용 파일을 생성하려면 `npm run build`를 실행합니다. `npm pack`과 `npm publish`도 패키징 전에 빌드합니다.

Then start storybook:

```
npm run storybook
```

This will open a local dev server at http://localhost:6006, where you
can interact with the elements and see your changes live, similar to
https://elements.wokwi.com.

패키지 진입점을 검사하고, Chromium에서 배포용 번들의 입력과 화면 갱신을 확인할 수 있습니다.

```sh
npm run build
npm run test:package
npx playwright install chromium
npm run test:browser
```

## Creating a new element

The easiest way to create a new element is to run the generator:

```
npm run new-element --name demo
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

* [Recreating The Arduino Pushbutton Using SVG And &lt;lit-element&gt;](https://www.smashingmagazine.com/2020/01/recreating-arduino-pushbutton-svg/) 
* [Turning Arduino OLED Display into a Web Component](https://blog.wokwi.com/making-an-arduino-ssd1306-lit-element/)

## License

Wokwi Elements are released under the [MIT license](LICENSE).
