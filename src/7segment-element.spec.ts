import { describe, it } from 'vitest';
import { SevenSegmentElement } from './7segment-element.js';
import { renderToPng, savePng } from './utils/test-utils.js';

describe('SevenSegmentElement', () => {
  it('should render to svg', async () => {
    const pngData = await renderToPng(new SevenSegmentElement(), SevenSegmentElement.styles);
    await savePng('wokwi-7segment', pngData);
  });
});
