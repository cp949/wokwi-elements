# 추가 검사

부품 동작 테스트(`packages/wokwi-elements/src/*.spec.ts`의 `unit` 프로젝트) 밖에서 도는 검사의 범위와 규칙이다. 테스트 작성 판단은 [testing.md](./testing.md)를 따른다. 어떤 변경에 어떤 검사를 돌리는지는 [workflow-shared.md](./workflow-shared.md#변경에-따른-추가-검사)의 "변경에 따른 추가 검사"가 정한다.

아래 검사는 모두 CI(`.github/workflows/ci.yml`)가 실행한다. `pnpm verify`에는 lint 규칙 검사만 들어간다. 시각 테스트는 Docker가 필요하고, 패키지·번들·Storybook 검사는 해당 변경이 있을 때 따로 돌린다.

## 시각 테스트

부품의 기본 모습을 기준 이미지와 비교한다.

위치: `packages/wokwi-elements/src/elements.visual.spec.ts`, 기준 이미지 `packages/wokwi-elements/src/__screenshots__`

실행:

```sh
pnpm test:visual:docker
```

범위:

- `src/index.ts`가 내보내는 부품마다 기본 속성의 모습 하나를 비교한다.
- 속성에 따라 달라지는 모습은 비교하지 않는다.

규칙:

- 폰트에 따라 결과가 달라지므로 Playwright 공식 Docker 이미지에서만 실행한다. Docker가 필요하다.
- Docker 이미지 태그는 설치한 `playwright` 버전을 따른다. CI의 `visual` 작업은 `ci.yml`에 태그를 직접 적으므로, `playwright`를 갱신하면 함께 고친다.
- 모습을 의도적으로 바꾼 경우에만 `pnpm test:visual:docker --update`로 기준 이미지를 갱신하고 함께 커밋한다. 실패를 없애려고 갱신하지 않는다.
- 갱신한 이미지는 눈으로 확인한다. 보고에 바뀐 부품을 적는다.

## 패키지 검사

배포 패키지의 진입점, 메타데이터, 타입 해석을 확인한다. 소비자는 `src`가 아니라 `dist`와 `exports`를 거쳐 패키지를 쓰기 때문이다.

위치: `packages/wokwi-elements/tests/package.mjs`, `package-types.mts`, `react-types.tsx`

실행:

```sh
pnpm test:package
```

범위:

- `package.mjs`: 공개 import 경로가 같은 부품 클래스를 공유하는지, 부품별 경로가 해당 부품만 등록하는지, 공개하지 않는 경로, 번들 파일, `custom-elements.json`, 패키지 폴더의 `README.md`와 `LICENSE`.
- `package-types.mts`: 공개 import 경로의 타입.
- `react-types.tsx`: React JSX에서 `wokwi-*` 태그의 타입. 지원하지 않는 선언은 `@ts-expect-error`로 확인한다.
- publint(`--strict`)와 attw(`--profile esm-only`)를 이어서 실행한다.

규칙:

- turbo가 `build`를 먼저 실행한다.
- 부품 동작 규칙은 이 검사에 더하지 않는다.

## 번들 검사

`<script>`로 불러오는 IIFE 번들이 부품을 등록하고 렌더링하는지 확인한다.

위치: `packages/wokwi-elements/tests/browser.mjs`

실행:

```sh
pnpm test:browser
```

범위:

- `dist/wokwi-elements.bundle.min.js`가 ESM과 같은 부품 클래스를 모두 `wokwi-` 태그로 등록하는지 본다.
- 대표 부품 하나의 렌더링을 본다. 부품 동작은 `src/*.spec.ts`가 소스 기준으로 검사한다.

규칙:

- turbo가 `build`를 먼저 실행한다.
- Chromium이 필요하다. 설치 명령은 `README.md`의 "Tests"에 있다.

## lint 규칙 검사

lint 플러그인 규칙이 실제로 보고되는지 확인한다. `oxlint`의 JS 플러그인은 alpha라서 갱신할 때 규칙이 오류 없이 빠질 수 있기 때문이다.

위치: `tests/lint-rules.mjs`, 위반 코드 `tests/fixtures/lint/`

실행:

```sh
pnpm test:lint
```

규칙:

- `.oxlintrc.json`의 플러그인 규칙을 더하거나 빼면 기대 목록과 위반 코드를 함께 고친다.
- 위반 코드는 `oxfmt` 대상에서 제외한다. 포맷하면 위반이 사라질 수 있다.

## Storybook 빌드

stories와 Storybook 설정이 빌드되는지 확인한다.

실행:

```sh
pnpm storybook:build
```

규칙:

- Storybook은 라이브러리의 `src`를 읽는다. Docs 탭의 `custom-elements.json`만 라이브러리 빌드 결과를 읽으므로, turbo가 `build`를 먼저 실행한다.
- stories에는 타입 검사가 없다. 빌드 성공은 타입이 맞는다는 뜻이 아니다.
