import { describe, it } from 'vitest';
import { DHT22Element } from './dht22-element.js';
import { renderToPng, savePng } from './utils/test-utils.js';

describe('DHT22Element', () => {
  it('should render to svg', async () => {
    const pngData = await renderToPng(new DHT22Element());
    await savePng('wokwi-dht22', pngData);
  });
});
