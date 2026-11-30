import { describe, it } from 'vitest';
import { IRReceiverElement } from './ir-receiver-element.js';
import { renderToPng, savePng } from './utils/test-utils.js';

describe('IRReceiverElement', () => {
  it('should render to svg', async () => {
    const pngData = await renderToPng(new IRReceiverElement());
    await savePng('wokwi-ir-receiver', pngData);
  });
});
