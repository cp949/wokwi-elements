# Wokwi Elements

Web Components for Arduino and various electronic parts.

[wokwi/wokwi-elements](https://github.com/wokwi/wokwi-elements)의 `@wokwi/elements` 1.9.2에서 갈라진 fork입니다. 패키지 이름은 `@cp949/wokwi-elements`이며, **아직 npm에 게시하지 않았습니다.** 아래의 설치와 CDN 예시는 게시한 뒤에 동작합니다.

Check out [the component catalog](https://elements.wokwi.com) of the original project.

Note: these elements only provide the presentation and display of the represented hardware. They do not provide the functional simulation code of the hardware. That is dependant on the application (simulator) that you wish to use these with, and thus up to you to create.

## Using Wokwi Elements

You can install the package with `npm` and then import it into your code:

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

## Local development

To prepare for local development, clone this repo, and then install
the dependencies:

```sh
nvm install
nvm use
npm ci
```

로컬 개발 기준은 Node.js 24이며, CI는 Node.js 22·24·26에서 실행합니다.
`npm ci` 시 lefthook이 Git pre-commit 훅(oxlint, oxfmt)을 자동 설치합니다. 설치하지 않으려면 `LEFTHOOK=0 npm ci`로 설치합니다.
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
| `npm run test:lint`                     | `oxlint`의 플러그인 규칙(lit, wc, storybook)이 위반 코드를 보고하는지 확인        |
| `npm run test:visual:docker`            | 부품 기본 모습을 기준 이미지(`src/__screenshots__`)와 비교                        |
| `npm run build && npm run test:package` | 패키지 진입점, publint, 타입 해석(attw)                                           |
| `npm run build && npm run test:browser` | 배포용 IIFE 번들의 부품 등록과 렌더링                                             |

시각 테스트는 폰트에 따라 결과가 달라지므로 CI와 같은 Playwright Docker 이미지에서 실행합니다(Docker 필요).
부품 모습을 의도적으로 바꿨다면 `npm run test:visual:docker -- --update`로 기준 이미지를 갱신하고 함께 커밋합니다.

lint는 `oxlint`, 포맷은 `oxfmt`를 사용합니다. lit·wc·storybook 규칙은 ESLint 플러그인을 `oxlint`의 JS 플러그인으로 실행합니다.
JS 플러그인은 alpha라서 `oxlint`를 올릴 때는 `npm run test:lint`를 실행합니다. `eslint` 패키지는 이 플러그인들의 peer dependency로 설치됩니다.

## 릴리스

버전과 변경 기록은 [Changesets](https://changesets.dev)로 관리합니다. 배포되는 결과가 달라지는 변경에는 `npm run changeset`으로 `.changeset/*.md` 파일을 만들어 함께 커밋합니다. `package.json`의 `version`은 직접 고치지 않습니다.

`main`에 push하면 `.github/workflows/release.yml`이 다음 순서로 동작합니다.

1. `.changeset/`에 변경 파일이 있으면 `version`과 `CHANGELOG.md`를 갱신하는 PR을 만들거나 갱신합니다.
2. 그 PR이 머지되면 unit, 패키지, 번들 테스트를 통과한 뒤 npm에 배포하고 git 태그와 GitHub Release를 만듭니다. 시각 회귀 테스트는 `ci.yml`에서 실행하며 배포를 막지 않습니다.

이 workflow는 `cp949/wokwi-elements`에서만 실행됩니다. 사용하기 전에 GitHub에서 다음을 설정합니다.

- fork 저장소는 Actions 탭에서 workflow 실행을 허용합니다.
- Settings > Actions > General에서 "Allow GitHub Actions to create and approve pull requests"를 켭니다.

### 첫 게시

`@cp949/wokwi-elements`는 아직 npm에 없습니다. [`npm trust` 문서](https://docs.npmjs.com/cli/v11/commands/npm-trust)는 패키지가 registry에 있어야 자동 배포 인증을 설정할 수 있다고 안내합니다. 따라서 첫 버전은 수동으로 게시합니다.

1. 버전 PR을 머지합니다. 이때 `publish` job은 인증 설정이 없어 실패할 것으로 예상합니다.
2. 머지된 `main`을 받아 `npm ci`, `npm test`, `npm run build`, `npm run test:package`, `npm run test:browser`를 실행합니다.
3. `cp949` scope에 게시 권한이 있는 npm 계정으로 `npm login`한 뒤 `npm publish`를 실행합니다. 공개 범위는 `publishConfig`에 설정되어 있습니다.
4. `npx changeset git-tag`로 태그를 만들고 push합니다.

### 자동 배포 연결

첫 게시 뒤, 다음 버전 PR을 머지하기 직전에 설정합니다. 새 설정은 2일 안에 첫 배포에 성공하지 않으면 만료됩니다.

- npmjs.com의 `@cp949/wokwi-elements` 설정에서 [trusted publisher](https://docs.npmjs.com/trusted-publishers)를 추가합니다. Organization or user는 `cp949`, Repository는 `wokwi-elements`, Workflow filename은 `release.yml`입니다. Environment name은 비워 둡니다.
- 같은 화면의 Allowed actions에서 `npm publish`를 허용합니다. **2026-09-03 이후에 만든 설정은 `npm stage publish`만 기본 허용하므로, 이 항목을 빠뜨리면 배포가 실패합니다.**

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
