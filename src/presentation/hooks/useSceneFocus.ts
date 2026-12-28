import { useEffect, useRef } from 'react';

/** Ao montar a cena, traz o palco para a tela (se preciso) e foca o elemento principal. */
export function useSceneFocus<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const stage = ref.current?.closest('.stage');
    if (stage && stage.getBoundingClientRect().top < 0) stage.scrollIntoView({ block: 'start' });
    ref.current?.focus({ preventScroll: true });
  }, []);
  return ref;
}
