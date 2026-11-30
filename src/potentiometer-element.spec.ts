import { describe, it } from 'vitest';
import { PotentiometerElement } from './potentiometer-element.js';
import { renderToPng, savePng } from './utils/test-utils.js';

describe('PotentiometerElement', () => {
  it('should render to svg', async () => {
    const pngData = await renderToPng(new PotentiometerElement(), PotentiometerElement.styles);
    await savePng('wokwi-potentiometer', pngData);
  });
});
