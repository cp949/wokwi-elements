import { describe, it } from 'vitest';
import { ServoElement } from './servo-element.js';
import { renderToPng, savePng } from './utils/test-utils.js';

describe('ServoElement', () => {
  it('should render to svg', async () => {
    const pngData = await renderToPng(new ServoElement());
    await savePng('wokwi-servo', pngData);
  });
});
