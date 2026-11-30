import { LEDElement, type ElementPin } from '@wokwi/elements';
import { LEDElement as DirectLEDElement } from '@wokwi/elements/dist/esm/led-element.js';
import { LEDElement as ComponentLEDElement } from '@wokwi/elements/components/led';

const deepConstructor: typeof LEDElement = DirectLEDElement;
const componentConstructor: typeof LEDElement = ComponentLEDElement;
const pins: ElementPin[] = new DirectLEDElement().pinInfo;

void [deepConstructor, componentConstructor, pins];
