import { describe, it } from 'vitest';
import { ArduinoNanoElement } from './arduino-nano-element.js';
import { renderToPng, savePng } from './utils/test-utils.js';

describe('ArduinoNanoElement', () => {
  it('should render to svg', async () => {
    const pngData = await renderToPng(new ArduinoNanoElement(), ArduinoNanoElement.styles);
    await savePng('wokwi-arduino-nano', pngData);
  });
});
