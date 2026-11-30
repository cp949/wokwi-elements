import { describe, it } from 'vitest';
import { FranzininhoElement } from './franzininho-element.js';
import { renderToPng, savePng } from './utils/test-utils.js';

describe('FranzininhoElement', () => {
  it('should render to svg', async () => {
    const pngData = await renderToPng(new FranzininhoElement(), FranzininhoElement.styles);
    await savePng('wokwi-franzininho', pngData);
  });
});
