import { describe, it } from 'vitest';
import { PIRMotionSensorElement } from './pir-motion-sensor-element.js';
import { renderToPng, savePng } from './utils/test-utils.js';

describe('PIRMotionSensorElement', () => {
  it('should render to svg', async () => {
    const pngData = await renderToPng(new PIRMotionSensorElement());
    await savePng('wokwi-pir-motion-sensor', pngData);
  });
});
