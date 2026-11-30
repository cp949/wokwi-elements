import { describe, it } from 'vitest';
import { BuzzerElement } from './buzzer-element.js';
import { renderToPng, savePng } from './utils/test-utils.js';

describe('BuzzerElement', () => {
  it('should render to svg', async () => {
    const pngData = await renderToPng(new BuzzerElement(), BuzzerElement.styles);
    await savePng('wokwi-buzzer', pngData);
  });
});
