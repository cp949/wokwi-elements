// 시각 회귀 테스트를 Playwright 공식 Docker 이미지에서 실행한다.
// 로컬 폰트와 무관하게 CI와 같은 기준 이미지를 만들고 비교하기 위해서다.
// 추가 인자는 vitest에 그대로 넘긴다. 예: pnpm run test:visual:docker --update
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// pnpm의 node_modules는 워크스페이스 루트를 가리키는 링크이므로 루트 전체를 마운트한다.
const root = fileURLToPath(new URL('../../..', import.meta.url));
// 이미지의 브라우저와 설치된 playwright 패키지 버전이 같아야 한다.
const { version } = JSON.parse(
  readFileSync(new URL('../node_modules/playwright/package.json', import.meta.url), 'utf8'),
);
const image = `mcr.microsoft.com/playwright:v${version}-noble`;

// 생성한 기준 이미지가 root 소유가 되지 않도록 현재 사용자로 실행한다.
const user = process.getuid ? ['--user', `${process.getuid()}:${process.getgid()}`] : [];

const result = spawnSync(
  'docker',
  [
    'run',
    '--rm',
    '--ipc=host',
    ...user,
    '-e',
    'HOME=/tmp',
    '-e',
    'CI',
    '-v',
    `${root}:/work`,
    '-w',
    '/work/packages/wokwi-elements',
    image,
    // 이미지에는 pnpm이 없으므로 설치된 실행 파일을 직접 부른다.
    'node_modules/.bin/vitest',
    'run',
    '--project',
    'visual',
    ...process.argv.slice(2),
  ],
  { stdio: 'inherit' },
);

process.exit(result.status ?? 1);
