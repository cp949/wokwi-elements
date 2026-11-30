// lint 규칙 검사용 위반 코드. 고치지 않는다.
import { within } from '@testing-library/dom';

export const lower_case = () => within(document.body);
