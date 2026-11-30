import { describe, it } from 'vitest';
import { FlameSensorElement } from './flame-sensor-element.js';
import { renderToPng, savePng } from './utils/test-utils.js';

describe('FlameSensorElement', () => {
  it('should render to svg', async () => {
    const pngData = await renderToPng(new FlameSensorElement());
    await savePng('wokwi-flame-sensor', pngData);
  });
});
