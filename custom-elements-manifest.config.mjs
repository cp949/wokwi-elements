// npm run analyze-components(Storybook용, 루트에 생성)와 npm run build(dist에 생성)가 함께 사용한다.
export default {
  globs: ['src/*-element.ts'],
  exclude: ['src/*.spec.ts', 'src/*.stories.ts'],
  litelement: true,
  // package.json의 customElements 필드는 배포 경로(dist)로 직접 관리한다.
  packagejson: false,
};
