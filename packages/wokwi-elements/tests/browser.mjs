// 배포용 IIFE 번들(dist/wokwi-elements.bundle.min.js)을 실제 Chromium에서 불러와 확인한다.
// 부품 동작은 src/*.spec.ts에서 소스 기준으로 검사하고, 여기서는 번들 산출물만 본다.
import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import * as esm from '@cp949/wokwi-elements';

const bundlePath = fileURLToPath(new URL('../dist/wokwi-elements.bundle.min.js', import.meta.url));
// Node에는 HTMLElement 전역이 없으므로 Lit 요소의 정적 필드로 부품 클래스를 고른다.
const elementNames = Object.entries(esm)
  .filter(([, value]) => typeof value === 'function' && value.elementProperties instanceof Map)
  .map(([name]) => name)
  .sort();

let browser;

before(async () => {
  browser = await chromium.launch();
});

after(async () => {
  await browser?.close();
});

test('번들은 ESM과 같은 부품 클래스를 모두 wokwi- 태그로 등록한다', async () => {
  const page = await browser.newPage();
  await page.addScriptTag({ path: bundlePath });

  const registered = await page.evaluate(() =>
    Object.entries(window.elements)
      .filter(([, value]) => typeof value === 'function' && value.elementProperties instanceof Map)
      .map(([name, value]) => [name, customElements.getName(value)])
      .sort(([a], [b]) => (a < b ? -1 : 1)),
  );

  assert.deepEqual(
    registered.map(([name]) => name),
    elementNames,
  );
  for (const [name, tag] of registered) {
    assert.match(tag ?? '', /^wokwi-/, name);
  }
  await page.close();
});

test('번들로 등록한 LED는 Shadow DOM에 SVG를 렌더링한다', async () => {
  const page = await browser.newPage();
  await page.setContent('<wokwi-led color="red" value></wokwi-led>');
  await page.addScriptTag({ path: bundlePath });

  const hasSvg = await page.evaluate(async () => {
    const led = document.querySelector('wokwi-led');
    await led.updateComplete;
    return led.shadowRoot.querySelector('svg') !== null;
  });
  assert.equal(hasSvg, true);
  await page.close();
});
