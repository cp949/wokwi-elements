// lint 규칙 검사용 위반 코드. 고치지 않는다.
import { storiesOf } from '@storybook/react';
import { expect } from '@jest/globals';
import { userEvent } from '@storybook/testing-library';

export const First = {
  play: async () => {
    userEvent.click(document.body);
    expect(1).toBe(1);
  },
};
export const Second = {
  play: async () => {
    await First.play({});
  },
};
export { storiesOf };
