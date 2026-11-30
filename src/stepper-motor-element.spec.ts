import { describe, it } from 'vitest';
import { StepperMotorElement } from './stepper-motor-element.js';
import { renderToPng, savePng } from './utils/test-utils.js';

describe('StepperMotorElement', () => {
  it('should render to svg', async () => {
    const pngData = await renderToPng(new StepperMotorElement());
    await savePng('wokwi-stepper-motor', pngData);
  });
});
