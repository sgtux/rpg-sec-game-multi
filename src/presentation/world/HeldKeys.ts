import type { Direction, Position } from '@/domain/entities/World';

const KEYS: Record<string, Direction> = {
  ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right',
  KeyW: 'up', KeyS: 'down', KeyA: 'left', KeyD: 'right',
};

/** Os comandos estão servindo a um campo ou a uma janela aberta, e não ao personagem. */
export const isTaken = () => document.activeElement instanceof HTMLInputElement || document.querySelector('dialog[open]') !== null;

/** Direções pressionadas agora. Duas juntas andam na diagonal; entre opostas, a mais recente manda. */
export class HeldKeys {
  private held: Direction[] = [];
  private space = false;

  constructor(private readonly onTalk: () => void, private readonly isMoving: () => boolean) {
    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('keyup', this.onKeyUp);
    window.addEventListener('blur', this.clear);
  }

  /** Para onde andar, com comprimento 1 em qualquer direção, ou null. */
  get heading(): Position | null {
    if (isTaken()) return null;
    const horizontal = this.held.filter((d) => d === 'left' || d === 'right').at(-1);
    const vertical = this.held.filter((d) => d === 'up' || d === 'down').at(-1);
    if (!horizontal && !vertical) return null;
    const x = horizontal ? (horizontal === 'right' ? 1 : -1) : 0;
    const y = vertical ? (vertical === 'down' ? 1 : -1) : 0;
    const length = Math.hypot(x, y);
    return { x: x / length, y: y / length };
  }

  /** Espaço pressionado: correr. */
  get running(): boolean {
    return this.space && !isTaken();
  }

  readonly clear = () => {
    this.held = [];
    this.space = false;
  };

  destroy() {
    window.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('keyup', this.onKeyUp);
    window.removeEventListener('blur', this.clear);
  }

  private readonly onKeyDown = (event: KeyboardEvent) => {
    if (isTaken() || event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.code === 'KeyE' && !event.repeat) this.onTalk();
    if (event.code === 'Space') {
      // Parado e com um botão em foco, o espaço continua servindo para acioná-lo.
      const isIdle = !document.activeElement || document.activeElement === document.body;
      if (!isIdle && !this.heading && !this.isMoving()) return;
      event.preventDefault();
      this.space = true;
      return;
    }
    const direction = KEYS[event.code];
    if (!direction) return;
    event.preventDefault();
    if (!event.repeat) this.held = [...this.held.filter((d) => d !== direction), direction];
  };

  private readonly onKeyUp = (event: KeyboardEvent) => {
    if (event.code === 'Space' && this.space) {
      event.preventDefault();
      this.space = false;
    }
    const direction = KEYS[event.code];
    if (direction) this.held = this.held.filter((d) => d !== direction);
  };
}
