import { type RefObject, useEffect, useLayoutEffect, useRef } from 'react';

type Target = EventTarget | RefObject<EventTarget | null> | null;

export function useDomEvent<T extends Event = Event>(
  type: string,
  handler: (event: T) => void,
  target?: Target,
  options?: AddEventListenerOptions | boolean,
): void {
  const ref = useRef(handler);
  useLayoutEffect(() => {
    ref.current = handler;
  });

  useEffect(() => {
    const el = resolveTarget(target);
    if (!el) return;
    const fn = (e: Event) => ref.current(e as T);
    el.addEventListener(type, fn, options);
    return () => el.removeEventListener(type, fn, options);
  }, [type, target, options]);
}

function resolveTarget(t: Target | undefined): EventTarget | null {
  if (t == null) return typeof window !== 'undefined' ? window : null;
  if (typeof t === 'object' && 'current' in t) return t.current;
  return t;
}
