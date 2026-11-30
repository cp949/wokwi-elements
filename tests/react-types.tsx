// React JSX에서 wokwi-* 태그 타입이 적용되는지 확인한다.
import '@cp949/wokwi-elements';

export const led = <wokwi-led color="red" value={true} />;
export const uno = <wokwi-arduino-uno led13={true} />;

// @ts-expect-error 부품에 없는 속성은 거부한다
export const unknownProp = <wokwi-led notAProp={1} />;
