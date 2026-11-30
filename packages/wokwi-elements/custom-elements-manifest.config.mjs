// pnpm run build가 dist/custom-elements.json을 만든다. Storybook 문서도 이 파일을 읽는다.
export default {
  globs: ['src/*-element.ts'],
  exclude: ['src/*.spec.ts'],
  litelement: true,
  // package.json의 customElements 필드는 배포 경로(dist)로 직접 관리한다.
  packagejson: false,
};
