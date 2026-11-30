# Wokwi Elements

Arduino 보드와 전자 부품의 Web Components 라이브러리 [`@cp949/wokwi-elements`](https://www.npmjs.com/package/@cp949/wokwi-elements)의 저장소다. pnpm workspace와 Turborepo로 관리한다.

라이브러리의 설치와 사용법은 [패키지 README](packages/wokwi-elements/README.md)에 있다.

## 저장소 구성

| 경로                      | 내용                                        |
| ------------------------- | ------------------------------------------- |
| `packages/wokwi-elements` | 배포하는 라이브러리 `@cp949/wokwi-elements` |
| `apps/storybook`          | 부품 카탈로그(stories). 배포하지 않는다     |
| `tests/`                  | 저장소 lint 설정 검사                       |
| `docs/agents/`            | 작업 흐름, 테스트, 문서 작성 규칙           |

## 개발 환경

Node.js와 pnpm이 필요하다. 로컬 개발 기준은 Node.js 24다. CI는 Node.js 22, 24, 26에서 실행한다.

```sh
nvm install
nvm use
corepack enable   # 또는 pnpm 12를 직접 설치한다
pnpm install --frozen-lockfile
```

`pnpm install`은 Git pre-commit 훅(oxlint, oxfmt)을 lefthook으로 설치한다. 설치하지 않으려면 `LEFTHOOK=0 pnpm install`을 실행한다.

`pnpm-workspace.yaml`의 `minimumReleaseAge`는 `0`이다. 갓 배포된 의존성도 바로 설치되므로, 의존성을 갱신할 때는 버전과 출처를 확인한다.

## 개발

```sh
pnpm run storybook   # http://localhost:6006
pnpm run build       # 배포용 파일 생성
```

Storybook은 라이브러리의 `src`를 직접 읽는다. 부품을 고치면 라이브러리를 다시 빌드하지 않아도 반영된다.

Storybook의 Docs 탭은 라이브러리 빌드가 만든 `custom-elements.json`을 읽는다. 코드의 docstring을 고쳤다면 `pnpm run storybook`을 다시 실행한다.

## 테스트

테스트는 Chromium에서 실행한다. 처음 한 번 브라우저를 설치한다.

```sh
pnpm --filter @cp949/wokwi-elements exec playwright install chromium
```

| 명령                          | 검사 내용                                                                                                 |
| ----------------------------- | --------------------------------------------------------------------------------------------------------- |
| `pnpm run verify`             | `lint`, `test:lint`, `format:check`, `typecheck`, `test`, `build`를 차례로 실행한다                       |
| `pnpm run test`               | 모든 공개 부품의 렌더링·핀 정보, 주요 부품의 마우스·키보드 조작 (`packages/wokwi-elements/src/*.spec.ts`) |
| `pnpm run test:lint`          | `oxlint`의 플러그인 규칙(lit, wc, storybook)이 위반 코드를 보고하는지 확인한다                            |
| `pnpm run test:visual:docker` | 부품 기본 모습을 기준 이미지(`packages/wokwi-elements/src/__screenshots__`)와 비교한다                    |
| `pnpm run test:package`       | 패키지 진입점, publint, 타입 해석(attw)을 확인한다. 필요한 빌드를 먼저 실행한다                           |
| `pnpm run test:browser`       | 배포용 IIFE 번들의 부품 등록과 렌더링을 확인한다. 필요한 빌드를 먼저 실행한다                             |

시각 테스트는 폰트에 따라 결과가 달라진다. 그래서 CI와 같은 Playwright Docker 이미지에서 실행한다(Docker 필요). 부품 모습을 의도적으로 바꿨다면 `pnpm run test:visual:docker --update`로 기준 이미지를 갱신해 함께 커밋한다.

lint는 `oxlint`, 포맷은 `oxfmt`를 사용한다. lit·wc·storybook 규칙은 ESLint 플러그인을 `oxlint`의 JS 플러그인으로 실행한다. JS 플러그인은 alpha라서 `oxlint`를 올릴 때는 `pnpm run test:lint`를 실행한다. `eslint` 패키지는 이 플러그인들의 peer dependency로 설치된다.

## 부품 추가

생성기를 실행한다.

```sh
pnpm run new-element demo
```

`demo` 부품과 `apps/storybook/stories/`의 story 파일이 만들어진다. 부품 작성 지침은 [CONTRIBUTING.md](CONTRIBUTING.md)를 따른다.

부품 제작 과정을 설명한 외부 자료는 다음과 같다. 원본 프로젝트 기준이라 이 저장소와 다를 수 있다.

- [Membrane keypad 부품 라이브 코딩 영상](https://www.youtube.com/watch?v=gh27icNatwA)
- [Recreating The Arduino Pushbutton Using SVG And &lt;lit-element&gt;](https://www.smashingmagazine.com/2020/01/recreating-arduino-pushbutton-svg/)
- [Turning Arduino OLED Display into a Web Component](https://blog.wokwi.com/making-an-arduino-ssd1306-lit-element/)

## 릴리스

버전과 변경 기록은 [Changesets](https://changesets.dev)로 관리한다. 배포 결과가 달라지는 변경에는 `pnpm run changeset`으로 `.changeset/*.md` 파일을 만들어 함께 커밋한다. `packages/wokwi-elements/package.json`의 `version`은 직접 고치지 않는다.

이 저장소는 버전 PR을 쓰지 않는다. 릴리스 순서는 다음과 같다.

1. `dev`에서 `pnpm run changeset:version`을 실행하고 결과를 커밋한다. `version`과 `CHANGELOG.md`가 갱신되고 `.changeset/`의 변경 파일이 삭제된다.
2. `dev`를 push해 CI가 통과하는지 확인한다.
3. `dev`를 `main`에 병합해 push한다.

`main`에 push하면 `.github/workflows/release.yml`이 `.changeset/`과 npm의 게시 상태를 보고 다음과 같이 동작한다.

| `main`의 상태                                 | 동작                                                                                    |
| --------------------------------------------- | --------------------------------------------------------------------------------------- |
| 변경 파일이 없고 현재 `version`이 npm에 없음  | unit, 패키지, 번들 테스트를 통과한 뒤 npm에 배포하고 git 태그와 GitHub Release를 만든다 |
| 변경 파일이 없고 현재 `version`이 이미 게시됨 | 배포하지 않는다                                                                         |
| 릴리스 대상이 적힌 변경 파일이 남아 있음      | 버전 PR을 만들려고 한다                                                                 |

변경 파일을 남긴 채 `main`에 push하면 안 된다. PR 생성을 허용하지 않으므로 해당 job이 실패할 것으로 예상하며, 릴리스용 브랜치가 원격에 남을 수 있다.

시각 회귀 테스트는 `ci.yml`에서 실행하며 배포를 막지 않는다.

### GitHub 설정

이 workflow는 `cp949/wokwi-elements`에서만 실행된다.

- fork 저장소는 Actions 탭에서 workflow 실행을 허용한다.
- Settings > Actions > General의 "Allow GitHub Actions to create and approve pull requests"는 끈 상태로 둔다.

### 자동 배포 인증

배포 job은 npm [trusted publishing](https://docs.npmjs.com/trusted-publishers)으로 인증한다. npmjs.com의 패키지 설정에서 다음과 같이 등록한다.

| 항목                 | 값               |
| -------------------- | ---------------- |
| Organization or user | `cp949`          |
| Repository           | `wokwi-elements` |
| Workflow filename    | `release.yml`    |
| Environment name     | 비워 둔다        |
| Allowed actions      | `npm publish`    |

- 새 설정은 `npm stage publish`만 기본으로 허용한다. `npm publish`를 허용하지 않으면 배포가 실패한다.
- 새 설정은 2일 안에 첫 배포에 성공하지 않으면 만료된다. 만료된 설정은 삭제하고 다시 만든다. 따라서 등록은 다음 버전을 `main`에 push하기 직전에 한다.

## 라이선스

[MIT](LICENSE)

## 원본 프로젝트

이 저장소는 [wokwi/wokwi-elements](https://github.com/wokwi/wokwi-elements)의 fork다. 원본의 부품 카탈로그는 [elements.wokwi.com](https://elements.wokwi.com)에서 볼 수 있다.
