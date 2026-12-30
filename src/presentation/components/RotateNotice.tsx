import { useLayoutEffect, useRef } from 'react';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { enterLandscape, UPRIGHT_PHONE } from '../landscape';

function Notice() {
  const ref = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const dialog = ref.current!;
    if (!dialog.open) dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog ref={ref} className="rotate" aria-labelledby="rotate-title" onCancel={(event) => event.preventDefault()}>
      <svg viewBox="0 0 64 64" aria-hidden="true"><rect x="20" y="8" width="24" height="48" rx="4" /><path d="M29 50h6" /></svg>
      <h2 id="rotate-title">Vire o celular</h2>
      <p>O jogo funciona com a tela deitada.</p>
      <button className="btn" type="button" onClick={() => void enterLandscape()}>Deitar a tela</button>
      <p><small>Se o botão não funcionar, gire o aparelho com a rotação automática ligada.</small></p>
    </dialog>
  );
}

/** Cobre o jogo enquanto o celular estiver em pé. */
export const RotateNotice = () => (useMediaQuery(UPRIGHT_PHONE) ? <Notice /> : null);
