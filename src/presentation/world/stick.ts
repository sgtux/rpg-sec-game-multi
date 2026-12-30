import type { Position } from '@/domain/entities/World';

/** Direção do manche na tela, com comprimento 1 e `y` para baixo. */
export interface Stick extends Position {
  running: boolean;
}

/** Perto do centro o dedo só está apoiado. */
const DEAD_ZONE = 0.18;
/** A partir daqui, o personagem corre. */
const RUN_ZONE = 0.85;

/** Lê o afastamento do dedo em relação ao centro. `radius` é o curso do manche, na mesma unidade. */
export function readStick(dx: number, dy: number, radius: number): Stick | null {
  const length = Math.hypot(dx, dy);
  if (length < radius * DEAD_ZONE) return null;
  return { x: dx / length, y: dy / length, running: length >= radius * RUN_ZONE };
}
