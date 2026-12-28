import { useEffect, useLayoutEffect, useRef, type ReactNode } from 'react';

/** Janela sobre a cidade. Só fecha quando a situação termina. */
export function SituationDialog({ sceneKey, children }: { sceneKey: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);

  // Abre antes dos efeitos da cena: showModal move o foco e desfaria o que ela escolheu.
  useLayoutEffect(() => {
    const dialog = ref.current!;
    if (!dialog.open) dialog.showModal();
    return () => dialog.close();
  }, []);

  useEffect(() => {
    ref.current!.scrollTop = 0;
  }, [sceneKey]);

  return (
    <dialog
      ref={ref}
      className="situation stage"
      aria-label="Situação da semana"
      onCancel={(event) => event.preventDefault()}
      onKeyDown={(event) => event.key === 'Escape' && event.preventDefault()}
    >
      {children}
    </dialog>
  );
}
