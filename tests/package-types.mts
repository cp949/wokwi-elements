import elements, { LEDElement, type ElementPin } from '@wokwi/elements';
import commonjs = require('@wokwi/elements');
import { LEDElement as DirectLEDElement } from '@wokwi/elements/dist/esm/led-element.js';
import { LEDElement as ComponentLEDElement } from '@wokwi/elements/components/led';

const esmConstructor: typeof LEDElement = elements.LEDElement;
const cjsConstructor: typeof LEDElement = commonjs.LEDElement;
const deepConstructor: typeof LEDElement = DirectLEDElement;
const componentConstructor: typeof LEDElement = ComponentLEDElement;
const pins: ElementPin[] = new DirectLEDElement().pinInfo;
