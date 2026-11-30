import { describe, it } from 'vitest';
import { LEDRingElement } from './led-ring-element.js';
import { renderToPng, savePng } from './utils/test-utils.js';

describe('LEDRingElement', () => {
  it('should render to svg', async () => {
    const pngData = await renderToPng(new LEDRingElement());
    await savePng('wokwi-led-ring', pngData);
  });
});
