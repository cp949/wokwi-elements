---
'@cp949/wokwi-elements': major
---

`lit`을 `dependencies`에서 `peerDependencies`(`^3.0.0`)로 옮깁니다. 소비자 프로젝트와 이 패키지가 같은 `lit` 인스턴스를 쓰게 하려는 변경입니다.

옮길 때 다음을 확인합니다.

- npm 7 이상과 pnpm은 peer 의존성을 자동으로 설치합니다. 그 외 패키지 관리자(Yarn 등)를 쓰거나 자동 설치를 끈 경우에는 `lit`을 직접 설치합니다.
- 소비자가 이미 `lit` 3.x를 쓰면 바꿀 것이 없습니다.
- `dist/wokwi-elements.bundle.min.js`는 `lit`을 포함하므로 영향이 없습니다.
