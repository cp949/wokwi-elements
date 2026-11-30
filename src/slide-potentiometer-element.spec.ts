import { describe, it } from 'vitest';
import { SlidePotentiometerElement } from './slide-potentiometer-element.js';
import { renderToPng, savePng } from './utils/test-utils.js';

describe('SlidePotentiometerElement', () => {
  it('should render to svg', async () => {
    const pngData = await renderToPng(
      new SlidePotentiometerElement(),
      SlidePotentiometerElement.styles,
    );
    await savePng('wokwi-slide-potentiometer', pngData);
  });
});
