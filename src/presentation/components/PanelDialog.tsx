import { useLayoutEffect, useRef, type ReactNode } from 'react';

/** Janela que o jogador abre e fecha quando quiser, ao contrário da situação da semana. */
export function PanelDialog({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const dialog = ref.current!;
    if (!dialog.open) dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={ref}
      className="situation"
      aria-label={title}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <article className="page sheet">
        <header className="page-head sheet-head">
          <h2>{title}</h2>
          <button className="btn" type="button" onClick={onClose}>Fechar</button>
        </header>
        {children}
      </article>
    </dialog>
  );
}
