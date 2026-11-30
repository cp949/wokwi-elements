/* eslint-disable @typescript-eslint/no-namespace, @typescript-eslint/no-empty-object-type */

// React JSX에서 wokwi-* 태그를 쓸 수 있게 하는 타입 선언.
// 태그 목록은 각 부품 파일의 HTMLElementTagNameMap 선언에서 가져오므로, 부품을 추가할 때 이 파일은 고치지 않는다.
import type React from 'react';
// HTMLElementTagNameMap 선언이 포함되도록 부품 모듈을 불러온다(타입 전용).
import type {} from './index.js';

type WokwiElement<T> = Partial<T> & React.ClassAttributes<T>;

type WokwiIntrinsicElements = {
  [Tag in keyof HTMLElementTagNameMap as Tag extends `wokwi-${string}` ? Tag : never]: WokwiElement<
    HTMLElementTagNameMap[Tag]
  >;
};

// 지원 범위는 React 19 이상이다. 18 이하는 커스텀 요소에 값을 문자열 attribute로 넘기므로
// 전역 JSX 네임스페이스에는 선언하지 않는다.
declare module 'react' {
  namespace JSX {
    interface IntrinsicElements extends WokwiIntrinsicElements {}
  }
}
