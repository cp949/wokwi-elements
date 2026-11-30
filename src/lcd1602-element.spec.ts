import { describe, it } from 'vitest';
import { LCD1602Element } from './lcd1602-element.js';
import { renderToPng, savePng } from './utils/test-utils.js';

describe('LCD1602Element', () => {
  it('should render to svg', async () => {
    const pngData = await renderToPng(new LCD1602Element(), LCD1602Element.styles);
    await savePng('wokwi-lcd1602', pngData);
  });
});
