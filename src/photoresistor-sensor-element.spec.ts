import { describe, it } from 'vitest';
import { PhotoresistorSensorElement } from './photoresistor-sensor-element.js';
import { renderToPng, savePng } from './utils/test-utils.js';

describe('PhotoresistorSensorElement', () => {
  it('should render to svg', async () => {
    const pngData = await renderToPng(new PhotoresistorSensorElement());
    await savePng('wokwi-photoresistor-sensor', pngData);
  });
});
