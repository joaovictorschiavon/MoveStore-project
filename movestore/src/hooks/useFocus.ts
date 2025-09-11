import { useRef, useEffect } from 'react';

export const useFocus = <T extends HTMLElement>(): [
  React.RefObject<T | null>,
  () => void,
] => {
  const htmlElRef = useRef<T>(null);

  const setFocus = (): void => {
    htmlElRef.current?.focus();
  };

  return [htmlElRef, setFocus];
};
