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

// @types/react 19 이상은 React.JSX만 사용한다.
declare module 'react' {
  namespace JSX {
    interface IntrinsicElements extends WokwiIntrinsicElements {}
  }
}

// @types/react 18 이하의 전역 JSX 네임스페이스 호환.
declare global {
  namespace JSX {
    interface IntrinsicElements extends WokwiIntrinsicElements {}
  }
}
