import { useEffect, useRef, type RefObject } from 'react';

export function useFocusOnMount<T extends HTMLElement = HTMLHeadingElement>(
  key?: string,
): RefObject<T> {
  const ref = useRef<T>(null);

  useEffect(() => {
    ref.current?.focus({ preventScroll: true });
  }, [key]);

  return ref;
}
