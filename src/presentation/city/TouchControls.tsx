import { useEffect, useRef, type PointerEvent } from 'react';
import type { Npc } from '@/domain/entities/World';
import { readStick, type Stick } from '../world/stick';

/** Curso da esfera, em pixels: a diferença entre o raio da base e o da esfera. */
const TRAVEL = 40;

/** Esfera que o dedo arrasta para andar; até a borda, corre. */
function Joystick({ onSteer }: { onSteer: (stick: Stick | null) => void }) {
  const knobRef = useRef<HTMLSpanElement>(null);
  const fingerRef = useRef<number | null>(null);

  // Uma situação pode abrir com o dedo ainda na tela.
  useEffect(() => () => onSteer(null), [onSteer]);

  function follow(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerId !== fingerRef.current) return;
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    const dx = event.clientX - left - width / 2;
    const dy = event.clientY - top - height / 2;
    const scale = Math.min(1, TRAVEL / (Math.hypot(dx, dy) || 1));
    knobRef.current!.style.transform = `translate(${dx * scale}px, ${dy * scale}px)`;
    onSteer(readStick(dx, dy, TRAVEL));
  }

  function release(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerId !== fingerRef.current) return;
    fingerRef.current = null;
    knobRef.current!.style.transform = '';
    onSteer(null);
  }

  return (
    // Quem usa leitor de tela anda pelos botões "Ir até".
    <div
      className="joystick"
      aria-hidden="true"
      onPointerDown={(event) => {
        if (fingerRef.current !== null) return;
        // Fecha o teclado da conversa, que ficaria com os comandos.
        if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
        fingerRef.current = event.pointerId;
        event.currentTarget.setPointerCapture(event.pointerId);
        follow(event);
      }}
      onPointerMove={follow}
      onPointerUp={release}
      onPointerCancel={release}
      onLostPointerCapture={release}
      onContextMenu={(event) => event.preventDefault()}
    >
      <span ref={knobRef} />
    </div>
  );
}

interface Props {
  /** Quem está ao alcance de uma conversa. */
  nearby: Npc | null;
  onSteer: (stick: Stick | null) => void;
  onTalk: () => void;
}

/** Controles de celular, sobre a cidade: andar com o polegar esquerdo e falar com o direito. */
export function TouchControls({ nearby, onSteer, onTalk }: Props) {
  return (
    <>
      <Joystick onSteer={onSteer} />
      {nearby && (
        <button className="talk-button" type="button" onClick={onTalk}>
          Falar<small>{nearby.name}</small>
        </button>
      )}
    </>
  );
}
