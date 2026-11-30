import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { test } from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);

test('루트 ESM과 CommonJS는 같은 모듈 인스턴스를 공유한다', async () => {
  assert.match(import.meta.resolve('@wokwi/elements'), /\/dist\/esm\/node-entry\.js$/);

  const esm = await import('@wokwi/elements');
  const cjs = require('@wokwi/elements');
  assert.strictEqual(esm.default, cjs);
  assert.strictEqual(esm.LEDElement, cjs.LEDElement);
  assert.deepEqual(
    Object.keys(esm),
    Object.keys(await import('@wokwi/elements/dist/cjs/index.js')),
  );
});

test('패키지 루트와 기존 ESM 하위 경로를 함께 불러오면 같은 부품 클래스를 사용한다', () => {
  execFileSync(
    process.execPath,
    [
      '--input-type=module',
      '--eval',
      `
        import assert from 'node:assert/strict';
        import { createRequire } from 'node:module';
        import { LEDElement as root } from '@wokwi/elements';
        import { LEDElement } from '@wokwi/elements/dist/esm/index.js';
        import { LEDElement as fromDirectory } from '@wokwi/elements/dist/esm';
        import { LEDElement as fromIndex } from '@wokwi/elements/dist/esm/index';
        import { LEDElement as withoutExtension } from '@wokwi/elements/dist/esm/led-element';
        import { LEDElement as direct } from '@wokwi/elements/dist/esm/led-element.js';
        import { LEDElement as fromNodeEntry } from '@wokwi/elements/dist/esm/node-entry.js';
        import { clamp as esmClamp } from '@wokwi/elements/dist/esm/utils/clamp';
        const require = createRequire(import.meta.url);
        assert.strictEqual(esmClamp, require('@wokwi/elements/dist/cjs/utils/clamp').clamp);
        for (const led of [
          LEDElement, fromDirectory, fromIndex, withoutExtension, direct, fromNodeEntry,
          require('@wokwi/elements/dist/esm').LEDElement,
          require('@wokwi/elements/dist/esm/led-element.js').LEDElement,
        ]) {
          assert.strictEqual(led, root);
        }
      `,
    ],
    { cwd: fileURLToPath(new URL('..', import.meta.url)), stdio: 'pipe' },
  );
});

test('기존 CommonJS 하위 경로와 메타데이터, CDN 파일을 찾을 수 있다', () => {
  assert.strictEqual(require('@wokwi/elements/dist/cjs'), require('@wokwi/elements'));
  assert.strictEqual(
    require('@wokwi/elements/dist/cjs/led-element'),
    require('@wokwi/elements/dist/cjs/led-element.js'),
  );
  assert.equal(require('@wokwi/elements/package.json').name, '@wokwi/elements');
  assert.equal(require('@wokwi/elements/dist/esm/package.json').type, 'module');
  for (const file of ['wokwi-elements.bundle.js', 'wokwi-elements.bundle.min.js']) {
    assert.ok(require.resolve(`@wokwi/elements/dist/${file}`).endsWith(file));
  }
});

test('LED 전용 경로는 LED를 등록하고 루트와 같은 클래스를 공유한다', () => {
  execFileSync(
    process.execPath,
    [
      '--input-type=module',
      '--eval',
      `
        import assert from 'node:assert/strict';
        import { createRequire } from 'node:module';
        import { LEDElement } from '@wokwi/elements/components/led';
        const require = createRequire(import.meta.url);
        assert.strictEqual(customElements.get('wokwi-led'), LEDElement);
        assert.equal(customElements.get('wokwi-pushbutton'), undefined);
        assert.strictEqual(require('@wokwi/elements/components/led').LEDElement, LEDElement);
        const root = await import('@wokwi/elements');
        assert.strictEqual(root.LEDElement, LEDElement);
        const dht22 = await import('@wokwi/elements/components/dht22');
        assert.strictEqual(dht22.Dht22Element, root.Dht22Element);
      `,
    ],
    { cwd: fileURLToPath(new URL('..', import.meta.url)), stdio: 'pipe' },
  );
});

test('ESM 산출물은 별도 프로세스에서 파일 URL로 불러올 수 있다', () => {
  const metadata = pathToFileURL(require.resolve('@wokwi/elements/dist/esm/package.json'));
  const entry = new URL('index.js', metadata);
  execFileSync(
    process.execPath,
    [
      '--input-type=module',
      '--eval',
      `
        import assert from 'node:assert/strict';
        import { LEDElement } from ${JSON.stringify(entry.href)};
        assert.equal(typeof LEDElement, 'function');
      `,
    ],
    { stdio: 'pipe' },
  );
});
