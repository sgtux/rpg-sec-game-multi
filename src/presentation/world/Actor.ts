import { Box3, Group, MathUtils, Vector3, type Scene } from 'three';
import { CSS2DObject } from 'three/addons/renderers/CSS2DRenderer.js';
import type { LookId, Position } from '@/domain/entities/World';
import { distance, RUN_SPEED } from '@/domain/services/movement';
import { CharacterModel } from './characterModel';
import { isPlayful } from './style';

const BALLOON_MS = 5000;
/**
 * Atraso com que os outros jogadores são desenhados. Cobre o intervalo entre dois avisos deles e
 * o envio do servidor, para sempre haver um próximo ponto conhecido.
 */
const PLAYBACK_DELAY_MS = 150;
/** Intervalo a partir do qual o jogador estava parado, e não apenas entre dois avisos. */
const IDLE_GAP_MS = 150;
/** Acima disso não é caminhada, e sim uma correção: aparece direto no lugar. */
const JUMP = 3;

interface Snapshot extends Position {
  heading: number;
  at: number;
}

export type ActorKind = 'self' | 'player' | 'npc';

/** Personagem na cidade, com nome, balão de fala e marcador. */
export class Actor {
  readonly root = new Group();
  /** Onde está agora, em blocos com fração. */
  position: Position;
  private readonly model: CharacterModel;
  private readonly tag: CSS2DObject;
  private readonly marker = document.createElement('div');
  private readonly balloon = document.createElement('div');
  private balloonLeft = 0;
  /** Velocidade real do último quadro, em blocos por segundo. */
  private speed = 0;
  private drawn: Position;
  private readonly snapshots: Snapshot[] = [];
  /** Diferença entre o relógio daqui e o do outro jogador, já com o menor atraso de rede visto. */
  private clockGap = Infinity;

  constructor(
    scene: Scene,
    private readonly heightAt: (position: Position) => number,
    name: string,
    outfit: LookId,
    { x, y }: Position,
    public heading: number,
    kind: ActorKind,
  ) {
    this.position = this.drawn = { x, y };
    this.model = new CharacterModel(outfit);
    this.model.root.rotation.y = heading;
    this.root.add(this.model.root);
    this.root.position.set(x + 0.5, this.heightAt(this.position), y + 0.5);

    // textContent, nunca HTML: nomes e falas vêm de outros jogadores.
    const label = document.createElement('div');
    label.className = 'actor-name';
    label.textContent = name;
    this.marker.className = 'actor-marker';
    this.balloon.className = 'actor-balloon';
    this.balloon.hidden = true;
    const element = document.createElement('div');
    element.className = `actor-tag ${kind}`;
    element.append(this.balloon, this.marker, label);
    this.tag = new CSS2DObject(element);
    this.tag.center.set(0.5, 1);
    this.tag.position.y = isPlayful() ? 2.08 : 1.86;
    this.root.add(this.tag);
    scene.add(this.root);
  }

  /** Volume clicável. */
  get bounds(): Box3 {
    const { x, y, z } = this.root.position;
    return new Box3(new Vector3(x - 0.4, y, z - 0.4), new Vector3(x + 0.4, y + 1.8, z + 0.4));
  }

  setMarker(text: string) {
    if (this.marker.textContent !== text) this.marker.textContent = text;
  }

  /** Recebe a posição de outro jogador, para ser alcançada por `playBack`. */
  follow({ x, y, heading, at }: Snapshot, now: number) {
    const last = this.snapshots.at(-1);
    if (last && last.at === at) return;
    // Sobe devagar para acompanhar uma rede que ficou mais lenta.
    this.clockGap = Math.min(this.clockGap + 1, now - at);
    if (last && (at < last.at || distance(last, { x, y }) > JUMP)) this.snapshots.length = 0;
    else if (last && at - last.at > IDLE_GAP_MS) this.snapshots.push({ ...last, at: at - 50 });
    this.snapshots.push({ x, y, heading, at });
  }

  /** Percorre em ritmo constante as posições recebidas. */
  playBack(now: number) {
    const time = now - this.clockGap - PLAYBACK_DELAY_MS;
    while (this.snapshots.length > 1 && this.snapshots[1].at <= time) this.snapshots.shift();
    const [from, to] = this.snapshots;
    if (!from) return;
    const t = to ? MathUtils.clamp((time - from.at) / (to.at - from.at), 0, 1) : 0;
    this.heading = (t > 0 ? to : from).heading;
    this.position = to ? { x: MathUtils.lerp(from.x, to.x, t), y: MathUtils.lerp(from.y, to.y, t) } : { x: from.x, y: from.y };
  }

  say(text: string) {
    this.balloon.textContent = text;
    this.balloon.hidden = false;
    this.marker.hidden = true;
    this.balloonLeft = BALLOON_MS;
  }

  /** Desenha a posição atual. `delta` em milissegundos. */
  update(delta: number) {
    const walked = distance(this.position, this.drawn);
    // Uma correção do servidor não é um passo.
    this.speed = delta > 0 && walked < 1 ? Math.min(RUN_SPEED * 1.2, (walked * 1000) / delta) : 0;
    this.drawn = this.position;
    const { position } = this.root;
    position.x = this.position.x + 0.5;
    position.z = this.position.y + 0.5;
    // O degrau do meio-fio é suavizado.
    position.y += (this.heightAt(this.position) - position.y) * Math.min(1, delta / 60);

    const { rotation } = this.model.root;
    const turn = MathUtils.euclideanModulo(this.heading - rotation.y + Math.PI, Math.PI * 2) - Math.PI;
    rotation.y += turn * (1 - Math.exp(-delta / 70));
    this.model.animate(delta / 1000, this.speed);

    if (this.balloonLeft > 0) {
      this.balloonLeft -= delta;
      if (this.balloonLeft <= 0) {
        this.balloon.hidden = true;
        this.marker.hidden = false;
      }
    }
  }

  destroy() {
    // O CSS2DObject só remove o seu elemento quando ele próprio sai da cena.
    this.tag.removeFromParent();
    this.root.removeFromParent();
  }

}
