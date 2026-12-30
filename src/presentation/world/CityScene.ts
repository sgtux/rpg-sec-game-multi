import { Mesh, MeshBasicMaterial, Plane, Raycaster, RingGeometry, Vector2, Vector3 } from 'three';
import type { ChatLine, CityConnection, VisiblePlayer } from '@/application/ports/CityGateway';
import { npcStatus } from '@/application/usecases/talkToNpc';
import type { GameState } from '@/domain/entities/GameState';
import type { Npc, Position, WorldMap } from '@/domain/entities/World';
import {
  canTalkTo, distance, FACING, headingOf, pathTo, pathToNpc, RUN_SPEED, settle, slide, WALK_SPEED,
} from '@/domain/services/movement';
import { Actor } from './Actor';
import { floorHeight } from './ground';
import { HeldKeys, isTaken } from './HeldKeys';
import { shared } from './materials';
import { createScenery, lightSources } from './scenery';
import { Stage3D } from './Stage3D';
import type { Stick } from './stick';
import { TOUCH } from '../landscape';

/** Intervalo máximo entre dois cliques, ou toques, para correr. */
const DOUBLE_CLICK_MS = 350;
/** Intervalo entre dois avisos de posição ao servidor. */
const REPORT_MS = 48;
/** Avanço máximo em um quadro: depois de um engasgo, um salto maior poderia cortar uma quina. */
const MAX_ADVANCE_MS = 100;
/** Tempo para o corpo ganhar ou perder velocidade. */
const INERTIA_MS = 55;
/** Diferença que só pode vir de um movimento recusado, e não de arredondamento. */
const DISAGREEMENT = 0.02;

export interface CitySceneOptions {
  parent: HTMLElement;
  connection: CityConnection;
  map: WorldMap;
  npcs: Npc[];
  /** Avisa quando muda quem está ao alcance de uma conversa. */
  onNearby: (npc: Npc | null) => void;
}

/**
 * Desenha a cidade e lê os controles. O próprio jogador anda antes da resposta do servidor;
 * se o servidor discordar, a posição dele prevalece.
 */
export class CityScene {
  private readonly stage: Stage3D;
  private readonly players = new Map<string, Actor>();
  private readonly npcActors = new Map<string, Actor>();
  private readonly keys: HeldKeys;
  private readonly target: Mesh;
  private self: Actor | null = null;
  private game: GameState | null = null;
  /** Pontos que faltam até o destino, em linha reta de um para o outro. */
  private path: Position[] = [];
  /** Velocidade pretendida, em blocos por segundo; uma parede pode impedi-la. */
  private velocity: Position = { x: 0, y: 0 };
  /** O caminho atual foi pedido com dois cliques. */
  private runPath = false;
  private lastClickAt = -Infinity;
  private npcToTalk: Npc | null = null;
  /** Manche dos controles de toque. */
  private stick: Stick | null = null;
  private nearby: Npc | null = null;
  private sequence = 0;
  /** Avisos ainda sem resposta do servidor. */
  private readonly pending = new Map<number, Position>();
  private reported = { x: NaN, y: NaN, heading: NaN };
  private reportedAt = 0;

  constructor(private readonly options: CitySceneOptions) {
    const { parent, map, npcs } = options;
    this.stage = new Stage3D(parent, lightSources(map));
    this.stage.scene.add(createScenery(map));
    this.target = new Mesh(
      new RingGeometry(0.3, 0.37, 40).rotateX(-Math.PI / 2),
      new MeshBasicMaterial({ color: '#ffd873', transparent: true, depthWrite: false }),
    );
    this.target.visible = false;
    this.stage.scene.add(this.target);
    for (const npc of npcs) {
      this.npcActors.set(npc.id, new Actor(this.stage.scene, this.heightAt, npc.name, npc.outfit, npc.position, FACING[npc.facing], 'npc'));
    }
    this.keys = new HeldKeys(() => this.talkToNearby(), () => this.path.length > 0 || this.pace > 0);
    this.stage.canvas.addEventListener('pointerdown', this.walkTo);
    this.stage.follow(new Vector3(map.spawn.x + 0.5, 0, map.spawn.y + 0.5), null);
    this.stage.start((delta) => this.update(delta));
  }

  dispose() {
    this.keys.destroy();
    this.stage.canvas.removeEventListener('pointerdown', this.walkTo);
    this.stage.dispose();
  }

  setGame(game: GameState) {
    this.game = game;
    for (const npc of this.options.npcs) {
      this.npcActors.get(npc.id)?.setMarker(npcStatus(game, npc) !== 'free' ? '' : npc.shopId ? '$' : '!');
    }
    if (game.scene.type !== 'city') this.halt();
  }

  showLine({ speakerId, text }: ChatLine) {
    if (!speakerId) return;
    (this.players.get(speakerId) ?? this.npcActors.get(speakerId))?.say(text);
  }

  setStick(stick: Stick | null) {
    this.stick = stick;
  }

  /** Vai até o NPC, andando ou correndo, e abre a conversa ao chegar. */
  goToNpc(npc: Npc, running = false) {
    if (!this.self || !this.isFree) return;
    const { map, npcs } = this.options;
    this.startPath(pathToNpc(map, npcs, this.self.position, npc), npc.position, npc, running);
  }

  private readonly heightAt = ({ x, y }: Position) =>
    floorHeight(this.options.map, { x: Math.round(x), y: Math.round(y) });

  private update(delta: number) {
    const now = performance.now();
    this.syncPlayers(now);
    if (this.self && this.isFree) {
      this.advance(this.self, Math.min(delta, MAX_ADVANCE_MS));
      if (now - this.reportedAt >= REPORT_MS) this.report(this.self, now);
    }
    this.watchNearby();
    for (const actor of this.players.values()) {
      if (actor !== this.self) actor.playBack(now);
      actor.update(delta);
    }
    for (const actor of this.npcActors.values()) actor.update(delta);
    if (this.self) this.stage.follow(this.self.root.position, delta);
    this.target.scale.setScalar(1 + Math.sin(shared.time.value * 5) * 0.08);
  }

  private get isFree() {
    return this.game?.scene.type === 'city';
  }

  private get pace() {
    return Math.hypot(this.velocity.x, this.velocity.y);
  }

  /** Para onde os comandos mandam andar, no mapa. As teclas seguem as ruas; o manche segue a tela, que é girada. */
  private get heading(): Position | null {
    if (this.keys.heading) return this.keys.heading;
    if (!this.stick || isTaken()) return null;
    const { x, y } = this.stick;
    // Eixo horizontal da tela, visto no chão.
    const right = new Vector3().setFromMatrixColumn(this.stage.camera.matrixWorld, 0).setY(0).normalize();
    return { x: right.x * x - right.z * y, y: right.z * x + right.x * y };
  }

  private advance(self: Actor, delta: number) {
    const held = this.heading;
    if (held) this.stop();
    if (this.path.length) {
      this.followPath(self, delta);
    } else if (this.npcToTalk) {
      const npc = this.npcToTalk;
      self.heading = headingOf(npc.position.x - self.position.x, npc.position.y - self.position.y);
      this.halt();
      // O servidor precisa saber que o jogador chegou antes de abrir a conversa.
      this.report(self, performance.now());
      this.options.connection.talk(npc.id);
    } else {
      this.steer(self, held, delta);
    }
  }

  /** Anda livremente na direção pedida, ganhando e perdendo velocidade aos poucos. */
  private steer(self: Actor, held: Position | null, delta: number) {
    const speed = held ? (this.keys.running || this.stick?.running ? RUN_SPEED : WALK_SPEED) : 0;
    const change = 1 - Math.exp(-delta / INERTIA_MS);
    this.velocity = {
      x: this.velocity.x + ((held?.x ?? 0) * speed - this.velocity.x) * change,
      y: this.velocity.y + ((held?.y ?? 0) * speed - this.velocity.y) * change,
    };
    if (!held && this.pace < 0.15) this.velocity = { x: 0, y: 0 };
    if (!this.pace) return;
    const { map, npcs } = this.options;
    const { x, y } = this.velocity;
    self.heading = headingOf(x, y);
    self.position = slide(map, npcs, self.position, (x * delta) / 1000, (y * delta) / 1000);
  }

  private followPath(self: Actor, delta: number) {
    const top = this.keys.running || this.runPath ? RUN_SPEED : WALK_SPEED;
    // Só a chegada desacelera; nas curvas o ritmo continua.
    const wanted = this.path.length > 1 ? top : Math.min(top, 0.8 + distance(self.position, this.path[0]) * 9);
    const speed = Math.min(top, this.pace + (wanted - this.pace) * (1 - Math.exp(-delta / INERTIA_MS)));
    let left = (speed * delta) / 1000;
    while (this.path.length && left > 0) {
      const [next] = this.path;
      const length = distance(self.position, next);
      if (length > 0.001) {
        const x = (next.x - self.position.x) / length;
        const y = (next.y - self.position.y) / length;
        const step = Math.min(left, length);
        self.position = { x: self.position.x + x * step, y: self.position.y + y * step };
        self.heading = headingOf(x, y);
        this.velocity = { x: x * speed, y: y * speed };
      }
      left -= length;
      if (left >= 0) this.path.shift();
    }
    if (!this.path.length && !this.npcToTalk) this.halt();
  }

  /** Conta ao servidor onde o jogador está, se algo mudou. */
  private report(self: Actor, now: number) {
    const { position: { x, y }, heading } = self;
    const { reported } = this;
    if (x === reported.x && y === reported.y && heading === reported.heading) return;
    this.reported = { x, y, heading };
    this.reportedAt = now;
    this.pending.set(++this.sequence, { x, y });
    this.options.connection.move({ x, y }, heading, this.sequence, now);
  }

  /** Esquece o destino, sem frear. */
  private stop() {
    this.path = [];
    this.runPath = false;
    this.npcToTalk = null;
    this.target.visible = false;
  }

  private halt() {
    this.stop();
    this.velocity = { x: 0, y: 0 };
  }

  private startPath(path: Position[] | null, marked: Position, npc: Npc | null, running: boolean) {
    this.stop();
    if (!path) return;
    this.path = path;
    this.runPath = running;
    this.npcToTalk = npc;
    this.target.position.set(marked.x + 0.5, this.heightAt(marked) + 0.03, marked.y + 0.5);
    this.target.visible = true;
  }

  private readonly walkTo = (event: PointerEvent) => {
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
    if (!this.self || !this.isFree) return;
    const running = event.timeStamp - this.lastClickAt < DOUBLE_CLICK_MS;
    this.lastClickAt = event.timeStamp;
    const { left, top, width, height } = this.stage.canvas.getBoundingClientRect();
    const pointer = new Vector2(((event.clientX - left) / width) * 2 - 1, 1 - ((event.clientY - top) / height) * 2);
    const raycaster = new Raycaster();
    raycaster.setFromCamera(pointer, this.stage.camera);

    const npc = this.options.npcs.find((n) => raycaster.ray.intersectsBox(this.npcActors.get(n.id)!.bounds));
    if (npc) {
      this.goToNpc(npc, running);
      return;
    }
    // Com o manche na tela, um toque no chão costuma ser sem querer.
    if (window.matchMedia(TOUCH).matches) return;
    const point = raycaster.ray.intersectPlane(new Plane(new Vector3(0, 1, 0), 0), new Vector3());
    if (!point) return;
    const { map, npcs } = this.options;
    // Rente a uma parede, vale o ponto mais próximo onde o personagem cabe.
    const goal = settle(map, npcs, { x: point.x - 0.5, y: point.z - 0.5 });
    if (goal) this.startPath(pathTo(map, npcs, this.self.position, goal), goal, null, running);
  };

  private findNearby(): Npc | null {
    if (!this.self || !this.isFree) return null;
    const { position } = this.self;
    return this.options.npcs.find((n) => canTalkTo(position, n)) ?? null;
  }

  private watchNearby() {
    const npc = this.findNearby();
    if (npc === this.nearby) return;
    this.nearby = npc;
    this.options.onNearby(npc);
  }

  talkToNearby() {
    const npc = this.findNearby();
    if (npc) this.goToNpc(npc);
  }

  private syncPlayers(now: number) {
    const visible = this.options.connection.players();
    for (const [id, actor] of this.players) {
      if (visible.has(id)) continue;
      actor.destroy();
      this.players.delete(id);
    }
    for (const player of visible.values()) {
      const actor = this.players.get(player.id) ?? this.addPlayer(player);
      actor.setMarker(player.busy ? '...' : '');
      if (actor === this.self) this.reconcile(actor, player);
      else actor.follow(player, now);
    }
  }

  /** Compara a resposta do servidor com o que foi enviado. Se ele discordar, a posição dele vale. */
  private reconcile(self: Actor, { x, y, ack }: VisiblePlayer) {
    const sent = this.pending.get(ack);
    if (!sent) return;
    for (const sequence of this.pending.keys()) if (sequence <= ack) this.pending.delete(sequence);
    if (distance(sent, { x, y }) <= DISAGREEMENT) return;
    // Os avisos ainda no caminho partiram da posição errada: as respostas deles não interessam.
    this.pending.clear();
    this.halt();
    self.position = { x, y };
  }

  private addPlayer(player: VisiblePlayer) {
    const isSelf = player.id === this.options.connection.selfId;
    const actor = new Actor(
      this.stage.scene, this.heightAt, player.name, player.outfit, player, player.heading, isSelf ? 'self' : 'player',
    );
    this.players.set(player.id, actor);
    if (isSelf) {
      this.self = actor;
      this.stage.follow(actor.root.position, null);
    }
    return actor;
  }
}
