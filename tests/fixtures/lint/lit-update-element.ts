// lint 규칙 검사용 위반 코드. 고치지 않는다.
import { LitElement } from 'lit';
import { customElement, property } from 'lit/decorators.js';

@customElement('x-fixture-update')
export class UpdateFixtureElement extends LitElement {
  @property() value = 0;

  // no-property-change-update: super.update() 뒤에서 속성을 바꾼다.
  update(changed: Map<string, unknown>) {
    super.update(changed);
    this.value = 2;
  }
}
