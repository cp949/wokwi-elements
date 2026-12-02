import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const root = fileURLToPath(new URL('..', import.meta.url));

// 커스텀 요소 등록은 프로세스 전역이라, 경로 조합마다 새 프로세스에서 확인한다.
function runModule(source) {
  execFileSync(process.execPath, ['--input-type=module', '--eval', source], {
    cwd: root,
    stdio: 'pipe',
  });
}

test('패키지 루트는 ESM 산출물을 가리키고 require로도 같은 모듈을 불러온다', async () => {
  assert.match(import.meta.resolve('@cp949/wokwi-elements'), /\/dist\/esm\/index\.js$/);

  const esm = await import('@cp949/wokwi-elements');
  const required = require('@cp949/wokwi-elements');
  assert.strictEqual(required.LEDElement, esm.LEDElement);
  assert.equal(esm.default, undefined);
});

test('루트, components, dist/esm 하위 경로는 같은 부품 클래스를 공유한다', () => {
  runModule(`
    import assert from 'node:assert/strict';
    import { createRequire } from 'node:module';
    import { LEDElement as root } from '@cp949/wokwi-elements';
    import { LEDElement as component } from '@cp949/wokwi-elements/components/led';
    import { LEDElement as directory } from '@cp949/wokwi-elements/dist/esm';
    import { LEDElement as withExtension } from '@cp949/wokwi-elements/dist/esm/led-element.js';
    import { LEDElement as withoutExtension } from '@cp949/wokwi-elements/dist/esm/led-element';
    import { clamp } from '@cp949/wokwi-elements/dist/esm/utils/clamp';
    const require = createRequire(import.meta.url);
    for (const led of [component, directory, withExtension, withoutExtension, require('@cp949/wokwi-elements/components/led').LEDElement]) {
      assert.strictEqual(led, root);
    }
    assert.equal(typeof clamp, 'function');
    assert.strictEqual(customElements.get('wokwi-led'), root);
  `);
});

test('components 경로는 해당 부품만 등록한다', () => {
  runModule(`
    import assert from 'node:assert/strict';
    import { LEDElement } from '@cp949/wokwi-elements/components/led';
    assert.strictEqual(customElements.get('wokwi-led'), LEDElement);
    assert.equal(customElements.get('wokwi-pushbutton'), undefined);
  `);
});

test('CommonJS 산출물과 내부 utils 경로는 공개하지 않는다', () => {
  for (const specifier of [
    '@cp949/wokwi-elements/dist/cjs/index.js',
    '@cp949/wokwi-elements/dist/cjs',
    '@cp949/wokwi-elements/components/utils/clamp',
  ]) {
    assert.throws(() => require.resolve(specifier), { code: 'ERR_PACKAGE_PATH_NOT_EXPORTED' });
  }
});

test('package.json은 공개하고 CDN 번들은 파일로만 배포한다', () => {
  assert.equal(require('@cp949/wokwi-elements/package.json').name, '@cp949/wokwi-elements');
  // IIFE 번들은 <script> 전용이라 exports에 넣지 않는다. CDN은 파일 경로로 제공한다.
  for (const file of ['wokwi-elements.bundle.js', 'wokwi-elements.bundle.min.js']) {
    assert.ok(existsSync(new URL(`../dist/${file}`, import.meta.url)), file);
  }
});

test('custom-elements.json에 공개 부품 54개의 태그와 속성이 있다', () => {
  const manifest = require('@cp949/wokwi-elements/custom-elements.json');
  // package.json의 customElements 필드(IDE·도구가 읽는 경로)와 exports 경로가 같은 파일이어야 한다.
  const { customElements: manifestPath } = require('@cp949/wokwi-elements/package.json');
  assert.strictEqual(
    require.resolve('@cp949/wokwi-elements/custom-elements.json'),
    fileURLToPath(new URL(`../${manifestPath}`, import.meta.url)),
  );
  const elements = manifest.modules
    .flatMap((module) => module.declarations ?? [])
    .filter((declaration) => declaration.customElement);
  assert.equal(elements.length, 54);
  const led = elements.find((element) => element.tagName === 'wokwi-led');
  assert.ok(led.attributes.some((attribute) => attribute.name === 'color'));
});

test('패키지 폴더에 README와 LICENSE가 있고 workspace 프로토콜 의존성이 없다', () => {
  for (const file of ['README.md', 'LICENSE']) {
    assert.ok(existsSync(new URL(`../${file}`, import.meta.url)), file);
  }
  const { dependencies = {}, peerDependencies = {} } = require('../package.json');
  for (const range of Object.values({ ...dependencies, ...peerDependencies })) {
    assert.doesNotMatch(range, /^(workspace|catalog):/);
  }
});
