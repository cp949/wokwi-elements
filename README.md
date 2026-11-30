# Wokwi Elements

Arduino와 전자 부품의 Web Components입니다. [wokwi/wokwi-elements](https://github.com/wokwi/wokwi-elements)의 fork이며, pnpm workspace와 Turborepo로 관리합니다.

패키지 설치와 사용법은 [packages/wokwi-elements/README.md](packages/wokwi-elements/README.md)에 있습니다.

## 구조

| 경로                      | 내용                                        |
| ------------------------- | ------------------------------------------- |
| `packages/wokwi-elements` | 배포하는 라이브러리 `@cp949/wokwi-elements` |
| `apps/storybook`          | 부품 카탈로그(stories). 배포하지 않음       |
| `tests/`                  | 저장소 lint 설정 검사                       |

## Local development

To prepare for local development, clone this repo, and then install
the dependencies:

```sh
nvm install
nvm use
corepack enable   # 또는 pnpm 12를 직접 설치합니다
pnpm install --frozen-lockfile
```

로컬 개발 기준은 Node.js 24이며, CI는 Node.js 22·24·26에서 실행합니다.
`pnpm install` 시 lefthook이 Git pre-commit 훅(oxlint, oxfmt)을 자동 설치합니다. 설치하지 않으려면 `LEFTHOOK=0 pnpm install`로 설치합니다.
배포용 파일을 생성하려면 `pnpm run build`를 실행합니다. `pnpm pack`과 `pnpm publish`도 패키징 전에 빌드합니다.

Then start storybook:

```
pnpm run storybook
```

This will open a local dev server at http://localhost:6006, where you
can interact with the elements and see your changes live, similar to
https://elements.wokwi.com.
Storybook은 라이브러리의 `src`를 직접 읽으므로, 부품을 고치면 라이브러리를 다시 빌드하지 않아도 반영됩니다.

## Tests

테스트는 Chromium에서 실행합니다. 처음 한 번 브라우저를 설치합니다.

```sh
pnpm --filter @cp949/wokwi-elements exec playwright install chromium
```

| 명령                          | 검사 내용                                                                                                 |
| ----------------------------- | --------------------------------------------------------------------------------------------------------- |
| `pnpm run test`               | 모든 공개 부품의 렌더링·핀 정보, 주요 부품의 마우스·키보드 조작 (`packages/wokwi-elements/src/*.spec.ts`) |
| `pnpm run verify`             | `lint`, `test:lint`, `format:check`, `typecheck`, `test`, `build`를 차례로 실행                           |
| `pnpm run test:lint`          | `oxlint`의 플러그인 규칙(lit, wc, storybook)이 위반 코드를 보고하는지 확인                                |
| `pnpm run test:visual:docker` | 부품 기본 모습을 기준 이미지(`packages/wokwi-elements/src/__screenshots__`)와 비교                        |
| `pnpm run test:package`       | 패키지 진입점, publint, 타입 해석(attw). 필요한 빌드를 먼저 실행                                          |
| `pnpm run test:browser`       | 배포용 IIFE 번들의 부품 등록과 렌더링. 필요한 빌드를 먼저 실행                                            |

시각 테스트는 폰트에 따라 결과가 달라지므로 CI와 같은 Playwright Docker 이미지에서 실행합니다(Docker 필요).
부품 모습을 의도적으로 바꿨다면 `pnpm run test:visual:docker --update`로 기준 이미지를 갱신하고 함께 커밋합니다.

lint는 `oxlint`, 포맷은 `oxfmt`를 사용합니다. lit·wc·storybook 규칙은 ESLint 플러그인을 `oxlint`의 JS 플러그인으로 실행합니다.
JS 플러그인은 alpha라서 `oxlint`를 올릴 때는 `pnpm run test:lint`를 실행합니다. `eslint` 패키지는 이 플러그인들의 peer dependency로 설치됩니다.

## 릴리스

버전과 변경 기록은 [Changesets](https://changesets.dev)로 관리합니다. 배포되는 결과가 달라지는 변경에는 `pnpm run changeset`으로 `.changeset/*.md` 파일을 만들어 함께 커밋합니다. `packages/wokwi-elements/package.json`의 `version`은 직접 고치지 않습니다.

이 저장소는 버전 PR을 쓰지 않습니다. 릴리스할 때는 다음 순서로 진행합니다.

1. `dev`에서 `pnpm run changeset:version`을 실행하고 결과를 커밋합니다. `version`과 `CHANGELOG.md`가 갱신되고 `.changeset/`의 변경 파일이 삭제됩니다.
2. `dev`를 push해 CI가 통과하는지 확인합니다.
3. `dev`를 `main`에 병합해 push합니다.

`main`에 push하면 `.github/workflows/release.yml`이 `.changeset/`과 npm의 게시 상태를 보고 다음과 같이 동작합니다.

| `main`의 상태                                 | 동작                                                                                      |
| --------------------------------------------- | ----------------------------------------------------------------------------------------- |
| 변경 파일이 없고 현재 `version`이 npm에 없음  | unit, 패키지, 번들 테스트를 통과한 뒤 npm에 배포하고 git 태그와 GitHub Release를 만듭니다 |
| 변경 파일이 없고 현재 `version`이 이미 게시됨 | 배포하지 않습니다                                                                         |
| 릴리스 대상이 적힌 변경 파일이 남아 있음      | 버전 PR을 만들려고 합니다                                                                 |

**변경 파일을 남긴 채 `main`에 push하지 않습니다.** PR 생성을 허용하지 않으므로 해당 job이 실패할 것으로 예상하며, 릴리스용 브랜치가 원격에 남을 수 있습니다.

시각 회귀 테스트는 `ci.yml`에서 실행하며 배포를 막지 않습니다.

이 workflow는 `cp949/wokwi-elements`에서만 실행됩니다. GitHub에서 다음을 설정합니다.

- fork 저장소는 Actions 탭에서 workflow 실행을 허용합니다.
- Settings > Actions > General의 "Allow GitHub Actions to create and approve pull requests"는 끈 상태로 둡니다.

### 첫 게시

[`npm trust` 문서](https://docs.npmjs.com/cli/v11/commands/npm-trust)는 패키지가 registry에 있어야 자동 배포 인증을 설정할 수 있다고 안내합니다. 따라서 첫 버전은 `main`에 push하기 전에 수동으로 게시합니다.

1. 릴리스 순서 1, 2를 진행하고 `dev`를 로컬 `main`에 병합합니다. 아직 push하지 않습니다.
2. `main`에서 `pnpm install --frozen-lockfile`, `pnpm run test`, `pnpm run build`, `pnpm run test:package`, `pnpm run test:browser`를 실행합니다.
3. `cp949` scope에 게시 권한이 있는 npm 계정으로 `npm login`한 뒤 `pnpm --filter @cp949/wokwi-elements publish`를 실행합니다. 공개 범위는 `publishConfig`에 설정되어 있습니다.
4. `pnpm view @cp949/wokwi-elements version`에 게시한 버전이 표시되는지 확인합니다. 표시되기 전에 `main`을 push하면 workflow가 같은 버전을 다시 배포하려고 합니다.
5. `pnpm exec changeset git-tag`로 태그를 만들고 `main`과 태그를 push합니다. 첫 버전의 GitHub Release는 자동으로 만들어지지 않습니다.

### 자동 배포 연결

첫 게시 뒤, 다음 버전을 `main`에 push하기 직전에 설정합니다. 새 설정은 2일 안에 첫 배포에 성공하지 않으면 만료됩니다.

- npmjs.com의 `@cp949/wokwi-elements` 설정에서 [trusted publisher](https://docs.npmjs.com/trusted-publishers)를 추가합니다. Organization or user는 `cp949`, Repository는 `wokwi-elements`, Workflow filename은 `release.yml`입니다. Environment name은 비워 둡니다.
- 같은 화면의 Allowed actions에서 `npm publish`를 허용합니다. **2026-09-03 이후에 만든 설정은 `npm stage publish`만 기본 허용하므로, 이 항목을 빠뜨리면 배포가 실패합니다.**

## Creating a new element

The easiest way to create a new element is to run the generator:

```
pnpm run new-element demo
```

This will generate a new element called `demo`. It will also
create a storybook file in `apps/storybook/stories/`, so you will be able to see the new element
in storybook (see the "Local development" section above).

Storybook의 Docs 탭은 라이브러리 빌드가 만든 `custom-elements.json`을 읽습니다. 코드의 docstring을 고쳤다면 `pnpm run storybook`을 다시 실행해야 반영됩니다.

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
