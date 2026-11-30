// oxlint의 JS 플러그인(alpha)은 업그레이드 때 규칙이 오류 없이 빠질 수 있어,
// 위반 코드(tests/fixtures/lint)에서 플러그인 규칙이 실제로 보고되는지 확인한다.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { describe, test } from 'node:test';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));

const expected = {
  lit: [
    'attribute-value-entities',
    'binding-positions',
    'no-duplicate-template-bindings',
    'no-invalid-html',
    'no-legacy-template-syntax',
    'no-property-change-update',
  ],
  wc: ['no-constructor-attributes', 'no-invalid-element-name', 'no-self-class'],
  storybook: [
    'await-interactions',
    'context-in-play-function',
    'default-exports',
    'hierarchy-separator',
    'no-redundant-story-name',
    'no-renderer-packages',
    'prefer-pascal-case',
    'story-exports',
    'use-storybook-expect',
    'use-storybook-testing-library',
  ],
};
const expectedNames = Object.entries(expected).flatMap(([plugin, rules]) =>
  rules.map((rule) => `${plugin}/${rule}`),
);

const run = spawnSync(
  process.execPath,
  ['node_modules/oxlint/bin/oxlint', '--format', 'json', 'tests/fixtures/lint'],
  { cwd: root, encoding: 'utf8' },
);

const reported = () => {
  let output;
  try {
    output = JSON.parse(run.stdout);
  } catch {
    assert.fail(`oxlint 출력이 JSON이 아닙니다.\n${run.stdout}\n${run.stderr}`);
  }
  return new Set(output.diagnostics.map(({ code }) => code?.replace(/^(.+)\((.+)\)$/, '$1/$2')));
};

describe('oxlint 플러그인 규칙', () => {
  for (const name of expectedNames) {
    test(`${name} 위반을 보고한다`, () => {
      assert.ok(reported().has(name), `${name} 규칙이 보고되지 않았습니다.`);
    });
  }

  test('설정에 켠 플러그인 규칙은 모두 검사 목록에 있다', () => {
    const path = `${root}/.oxlintrc.json`;
    assert.ok(existsSync(path), '.oxlintrc.json이 없습니다.');
    // 설정 파일의 줄 주석을 지우고 읽는다.
    const config = JSON.parse(readFileSync(path, 'utf8').replace(/^\s*\/\/.*$/gm, ''));
    const enabled = [config, ...(config.overrides ?? [])]
      .flatMap(({ rules = {} }) => Object.entries(rules))
      .filter(([name, level]) => /^(lit|wc|storybook)\//.test(name) && level !== 'off')
      .map(([name]) => name);
    assert.deepEqual(enabled.sort(), [...expectedNames].sort());
  });
});
