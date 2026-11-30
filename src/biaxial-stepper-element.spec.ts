import { describe, it } from 'vitest';
import { BiaxialStepperElement } from './biaxial-stepper-element.js';
import { renderToPng, savePng } from './utils/test-utils.js';

describe('BiaxialStepperElement', () => {
  it('should render to svg', async () => {
    const pngData = await renderToPng(new BiaxialStepperElement());
    await savePng('wokwi-biaxial-stepper', pngData);
  });
});
