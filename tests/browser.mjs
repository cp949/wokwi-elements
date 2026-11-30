import assert from 'node:assert/strict';
import { after, afterEach, before, beforeEach, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const bundlePath = fileURLToPath(new URL('../dist/wokwi-elements.bundle.min.js', import.meta.url));
let browser;
let page;

before(async () => {
  browser = await chromium.launch();
});

beforeEach(async () => {
  page = await browser.newPage();
  await page.addScriptTag({ path: bundlePath });
});

afterEach(async () => {
  await page?.close();
});

after(async () => {
  await browser?.close();
});

test('푸시버튼의 마우스와 키보드 조작은 누름과 해제 이벤트를 전달한다', async () => {
  await page.evaluate(() => {
    const element = document.createElement('wokwi-pushbutton');
    window.buttonEvents = [];
    for (const type of ['button-press', 'button-release']) {
      element.addEventListener(type, () => window.buttonEvents.push([type, element.pressed]));
    }
    document.body.append(element);
  });

  const button = page.getByRole('button');
  await button.click();
  await button.press('Space');

  assert.deepEqual(await page.evaluate(() => window.buttonEvents), [
    ['button-press', true],
    ['button-release', false],
    ['button-press', true],
    ['button-release', false],
  ]);
});

test('LED를 뒤집으면 양극과 음극 좌표가 바뀌고 핀 변경 이벤트가 발생한다', async () => {
  const result = await page.evaluate(async () => {
    const element = document.createElement('wokwi-led');
    document.body.append(element);
    await element.updateComplete;

    const before = element.pinInfo.map(({ name, x }) => [name, x]);
    let changes = 0;
    element.addEventListener('pininfo-change', () => changes++);
    element.flip = true;
    await element.updateComplete;
    return { before, after: element.pinInfo.map(({ name, x }) => [name, x]), changes };
  });

  assert.deepEqual(result, {
    before: [
      ['A', 25],
      ['C', 15],
    ],
    after: [
      ['A', 15],
      ['C', 25],
    ],
    changes: 1,
  });
});

test('SSD1306의 redraw는 기존 ImageData에 변경한 픽셀을 캔버스에 반영한다', async () => {
  const pixel = await page.evaluate(async () => {
    const element = document.createElement('wokwi-ssd1306');
    document.body.append(element);
    await element.updateComplete;

    element.imageData.data.set([255, 255, 255, 255]);
    element.redraw();

    const ctx = element.shadowRoot.querySelector('canvas').getContext('2d');
    return Array.from(ctx.getImageData(0, 0, 1, 1).data);
  });

  assert.deepEqual(pixel, [255, 255, 255, 255]);
});

test('가변저항은 이름이 있는 슬라이더 하나를 제공하고 방향키로 값을 조작한다', async () => {
  await page.setContent('<wokwi-potentiometer></wokwi-potentiometer>');

  const slider = page.getByRole('slider');
  await slider.first().waitFor();
  assert.equal(await slider.count(), 1);

  const potentiometer = page.getByRole('slider', { name: 'Potentiometer' });
  assert.equal(await potentiometer.count(), 1);
  await potentiometer.press('ArrowRight');
  assert.equal(await potentiometer.inputValue(), '1');
  assert.equal(await page.locator('wokwi-potentiometer').evaluate((element) => element.value), 1);
});
