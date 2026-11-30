import { describe, it } from 'vitest';
import { HeartBeatSensorElement } from './heart-beat-sensor-element.js';
import { renderToPng, savePng } from './utils/test-utils.js';

describe('HeartBeatSensorElement', () => {
  it('should render to svg', async () => {
    const pngData = await renderToPng(new HeartBeatSensorElement());
    await savePng('wokwi-heart-beat-sensor', pngData);
  });
});
