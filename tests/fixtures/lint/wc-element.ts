// lint 규칙 검사용 위반 코드. 고치지 않는다.
export class ConstructorAttributeElement extends HTMLElement {
  constructor() {
    super();
    this.setAttribute('role', 'button');
  }
}
customElements.define('Invalid', ConstructorAttributeElement);

export class SelfClassElement extends HTMLElement {
  connectedCallback() {
    this.classList.add('fixture');
  }
}
