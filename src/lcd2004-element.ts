import { customElement } from 'lit/decorators.js';
import { LCD1602Element } from './lcd1602-element.js';

@customElement('wokwi-lcd2004')
export class LCD2004Element extends LCD1602Element {
  protected numCols = 20;
  protected numRows = 4;
}

declare global {
  interface HTMLElementTagNameMap {
    'wokwi-lcd2004': LCD2004Element;
  }
}
