import { describe, it } from 'vitest';
import { MembraneKeypadElement } from './membrane-keypad-element.js';
import { renderToPng, savePng } from './utils/test-utils.js';

describe('MembraneKeypadElement', () => {
  it('should render to svg', async () => {
    const pngData = await renderToPng(new MembraneKeypadElement(), MembraneKeypadElement.styles);
    await savePng('wokwi-membrane-keypad', pngData);
  });
});
