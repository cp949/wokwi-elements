import { describe, it } from 'vitest';
import { TiltSwitchElement } from './tilt-switch-element.js';
import { renderToPng, savePng } from './utils/test-utils.js';

describe('TiltSwitchElement', () => {
  it('should render to svg', async () => {
    const pngData = await renderToPng(new TiltSwitchElement());
    await savePng('wokwi-tilt-switch', pngData);
  });
});
