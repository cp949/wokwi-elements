// lint 규칙 검사용 위반 코드. 고치지 않는다.
import { html, LitElement } from 'lit';

export class FixtureElement extends LitElement {
  attributeValueEntities() {
    return html`<div class="a&b"></div>`;
  }
  bindingPositions() {
    return html`<${'div'}></div>`;
  }
  noDuplicateTemplateBindings() {
    return html`<div a="x" a="y"></div>`;
  }
  noInvalidHtml() {
    return html`<div></span></div>`;
  }
  noLegacyTemplateSyntax() {
    return html`<div on-click=${this.noInvalidHtml}></div>`;
  }
}
