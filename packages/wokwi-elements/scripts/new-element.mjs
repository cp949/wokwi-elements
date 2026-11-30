// 새 부품의 기본 파일을 만든다.
// 사용법: pnpm run new-element <이름>   예: pnpm run new-element demo-sensor
// 만드는 파일: src/<이름>-element.ts, apps/storybook/stories/<이름>-element.stories.ts
// 수정하는 파일: src/index.ts (export 한 줄 추가)
import { appendFileSync, existsSync, readFileSync, writeFileSync } from 'node:fs';

// pnpm은 `--`도 인자로 넘기므로 건너뛴다.
const name = process.argv.slice(2).find((arg) => arg !== '--');
if (!name || !/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(name)) {
  console.error(
    '부품 이름은 소문자와 숫자를 -로 이은 형식이어야 합니다. 예: pnpm run new-element demo-sensor',
  );
  process.exit(1);
}

const className = `${name
  .split('-')
  .map((part) => part[0].toUpperCase() + part.slice(1))
  .join('')}Element`;
const title = name
  .split('-')
  .map((part) => part[0].toUpperCase() + part.slice(1))
  .join(' ');
const tag = `wokwi-${name}`;
const src = new URL('../src/', import.meta.url);
const elementFile = new URL(`${name}-element.ts`, src);
const stories = new URL('../../../apps/storybook/stories/', import.meta.url);
const storiesFile = new URL(`${name}-element.stories.ts`, stories);
const indexFile = new URL('index.ts', src);

for (const file of [elementFile, storiesFile]) {
  if (existsSync(file)) {
    console.error(`이미 있는 파일입니다: ${file.pathname}`);
    process.exit(1);
  }
}

writeFileSync(
  elementFile,
  `import { html, LitElement } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import type { ElementPin } from './pin.js';

@customElement('${tag}')
export class ${className} extends LitElement {
  @property() value = 0;

  readonly pinInfo: ElementPin[] = [];

  render() {
    const { value } = this;
    return html\`
      <svg
        width="40mm"
        height="25mm"
        version="1.1"
        viewBox="0 0 40 25"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="20" cy="12.5" r="\${value}" fill="red" stroke="blue" />
      </svg>
    \`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    '${tag}': ${className};
  }
}
`,
);

writeFileSync(
  storiesFile,
  `import { html } from 'lit';
import '@cp949/wokwi-elements/components/${name}';

export default {
  title: '${title}',
  component: '${tag}',
  argTypes: {
    value: { control: { type: 'number', min: 1, max: 10, step: 1 } },
  },
  args: {
    value: 5,
  },
};

const Template = ({ value }) => html\`<${tag} value=\${value}></${tag}>\`;

export const Default = Template.bind({});
Default.args = { value: 5 };

export const Large = Template.bind({});
Large.args = { value: 10 };
`,
);

const exportLine = `export { ${className} } from './${name}-element.js';\n`;
if (!readFileSync(indexFile, 'utf8').includes(exportLine)) {
  appendFileSync(indexFile, exportLine);
}

console.log(`생성: src/${name}-element.ts, apps/storybook/stories/${name}-element.stories.ts`);
console.log(`수정: src/index.ts (${className} export 추가)`);
