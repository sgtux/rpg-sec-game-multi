import type { Direction, Npc, Position, SolidObject, WorldMap } from '../entities/World';

/** Blocos por segundo. Correndo é também o ritmo máximo que o servidor aceita. */
export const WALK_SPEED = 2.8;
export const RUN_SPEED = 4.8;
/** Raio do corpo de um personagem, em blocos. */
export const BODY_RADIUS = 0.28;
/** Alcance de uma conversa, que inclui os blocos na diagonal. */
const TALK_REACH = 1.5;

/** Objetos redondos, com o raio que ocupam. Os demais preenchem o bloco inteiro. */
const ROUND: Partial<Record<SolidObject, number>> = { tree: 0.3, lamp: 0.25, bush: 0.42, plant: 0.35 };
const NPC_RADIUS = 0.3;

/** Distância máxima entre duas verificações ao longo de um trajeto. */
const SAMPLE = 0.1;
/** Contas com frações nunca encostam exatamente na borda. */
const EPSILON = 0.001;

/** Ângulo para onde olha quem anda nessa direção: 0 é para baixo no mapa e π/2, para a direita. */
export const headingOf = (dx: number, dy: number) => Math.atan2(dx, dy);
export const FACING: Record<Direction, number> = {
  down: headingOf(0, 1),
  right: headingOf(1, 0),
  up: headingOf(0, -1),
  left: headingOf(-1, 0),
};

export const distance = (a: Position, b: Position) => Math.hypot(a.x - b.x, a.y - b.y);

export const canTalkTo = (position: Position, npc: Npc) => distance(position, npc.position) <= TALK_REACH;

const tileOf = ({ x, y }: Position): Position => ({ x: Math.round(x), y: Math.round(y) });
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/** O bloco está vazio. Jogadores não bloqueiam uns aos outros, para ninguém fechar uma porta. */
export function isWalkable(map: WorldMap, npcs: Npc[], { x, y }: Position): boolean {
  if (x < 0 || y < 0 || x >= map.width || y >= map.height) return false;
  return !map.objects[y * map.width + x] && !npcs.some(({ position }) => position.x === x && position.y === y);
}

interface Contact {
  /** Espaço livre entre o ponto e o obstáculo. */
  gap: number;
  /** Direção que afasta do obstáculo. */
  awayX: number;
  awayY: number;
}

/** O obstáculo mais próximo entre os blocos vizinhos e os NPCs, ou null. */
function nearestObstacle(map: WorldMap, npcs: Npc[], point: Position): Contact | null {
  let nearest: Contact | null = null;
  const consider = (x: number, y: number, radius: number) => {
    const dx = point.x - x;
    const dy = point.y - y;
    const length = Math.hypot(dx, dy);
    const gap = length - radius;
    if (nearest && nearest.gap <= gap) return;
    nearest = { gap, awayX: length ? dx / length : 0, awayY: length ? dy / length : 0 };
  };

  const tile = tileOf(point);
  for (let y = Math.max(0, tile.y - 1); y <= Math.min(map.height - 1, tile.y + 1); y++) {
    for (let x = Math.max(0, tile.x - 1); x <= Math.min(map.width - 1, tile.x + 1); x++) {
      const object = map.objects[y * map.width + x];
      if (!object) continue;
      const radius = ROUND[object];
      if (radius) consider(x, y, radius);
      else consider(clamp(point.x, x - 0.5, x + 0.5), clamp(point.y, y - 0.5, y + 0.5), 0);
    }
  }
  for (const { position } of npcs) consider(position.x, position.y, NPC_RADIUS);
  return nearest;
}

/** Cabe alguém com esse raio no ponto, sem tocar em nada nem sair do mapa? */
export function canStand(map: WorldMap, npcs: Npc[], point: Position, radius = BODY_RADIUS): boolean {
  const reach = radius - EPSILON;
  if (point.x < reach - 0.5 || point.x > map.width - 0.5 - reach) return false;
  if (point.y < reach - 0.5 || point.y > map.height - 0.5 - reach) return false;
  const nearest = nearestObstacle(map, npcs, point);
  return !nearest || nearest.gap >= reach;
}

/** O trajeto reto entre os dois pontos está livre? */
export function canCross(map: WorldMap, npcs: Npc[], from: Position, to: Position, radius = BODY_RADIUS): boolean {
  const samples = Math.max(1, Math.ceil(distance(from, to) / SAMPLE));
  for (let i = 0; i <= samples; i++) {
    const t = i / samples;
    const point = { x: from.x + (to.x - from.x) * t, y: from.y + (to.y - from.y) * t };
    if (!canStand(map, npcs, point, radius)) return false;
  }
  return true;
}

/** Afasta o ponto do que estiver encostando nele, ou devolve null se não houver espaço por perto. */
export function settle(map: WorldMap, npcs: Npc[], point: Position): Position | null {
  const inside = ({ x, y }: Position): Position => ({
    x: clamp(x, BODY_RADIUS - 0.5, map.width - 0.5 - BODY_RADIUS),
    y: clamp(y, BODY_RADIUS - 0.5, map.height - 0.5 - BODY_RADIUS),
  });
  let settled = inside(point);
  // Um canto encosta em dois obstáculos; o mais próximo sai primeiro, para não enroscar nas emendas.
  for (let i = 0; i < 6 && !canStand(map, npcs, settled); i++) {
    const nearest = nearestObstacle(map, npcs, settled);
    if (!nearest) break;
    const push = BODY_RADIUS - nearest.gap;
    settled = inside({ x: settled.x + nearest.awayX * push, y: settled.y + nearest.awayY * push });
  }
  return canStand(map, npcs, settled) ? settled : null;
}

/** Anda em qualquer direção, deslizando no que encontrar pela frente. */
export function slide(map: WorldMap, npcs: Npc[], from: Position, dx: number, dy: number): Position {
  const steps = Math.max(1, Math.ceil(Math.hypot(dx, dy) / SAMPLE));
  let position = from;
  for (let i = 0; i < steps; i++) {
    const next = settle(map, npcs, { x: position.x + dx / steps, y: position.y + dy / steps });
    if (!next) break;
    position = next;
  }
  return position;
}

const AROUND = [-1, 0, 1].flatMap((y) => [-1, 0, 1].map((x) => ({ x, y }))).filter(({ x, y }) => x || y);

/**
 * Pontos a seguir, em linha reta de um para o outro, até um bloco que satisfaça o objetivo;
 * `end` é o ponto exato da chegada, se não for o centro do bloco. Devolve null se não houver caminho.
 */
function route(
  map: WorldMap,
  npcs: Npc[],
  from: Position,
  isGoal: (tile: Position) => boolean,
  end?: Position,
): Position[] | null {
  const start = settle(map, npcs, from);
  if (!start) return null;
  const keyOf = (p: Position) => p.y * map.width + p.x;
  const costs = new Map<number, number>();
  const previous = new Map<number, Position>();
  const open: Position[] = [];
  const visit = (tile: Position, cost: number, origin?: Position) => {
    const key = keyOf(tile);
    const known = costs.get(key);
    if (known !== undefined && known <= cost) return;
    costs.set(key, cost);
    if (origin) previous.set(key, origin);
    if (known === undefined) open.push(tile);
  };

  const here = tileOf(start);
  for (const { x, y } of [{ x: 0, y: 0 }, ...AROUND]) {
    const tile = { x: here.x + x, y: here.y + y };
    if (isWalkable(map, npcs, tile) && canCross(map, npcs, start, tile)) visit(tile, distance(start, tile));
  }

  while (open.length) {
    let best = 0;
    for (let i = 1; i < open.length; i++) {
      if (costs.get(keyOf(open[i]))! < costs.get(keyOf(open[best]))!) best = i;
    }
    const [current] = open.splice(best, 1);
    if (isGoal(current)) {
      const points = end ? [end] : [];
      for (let tile: Position | undefined = current; tile; tile = previous.get(keyOf(tile))) points.unshift(tile);
      return straighten(map, npcs, start, points);
    }
    for (const { x, y } of AROUND) {
      const next = { x: current.x + x, y: current.y + y };
      if (!isWalkable(map, npcs, next)) continue;
      // Na diagonal, os dois blocos ao lado precisam estar livres para não raspar na quina.
      if (x && y && !(isWalkable(map, npcs, { x: next.x, y: current.y }) && isWalkable(map, npcs, { x: current.x, y: next.y }))) continue;
      visit(next, costs.get(keyOf(current))! + Math.hypot(x, y), current);
    }
  }
  return null;
}

/** Tira os pontos intermediários que uma linha reta dispensa. */
function straighten(map: WorldMap, npcs: Npc[], start: Position, points: Position[]): Position[] {
  const result: Position[] = [];
  let anchor = start;
  for (let i = 0; i < points.length;) {
    let farthest = points.length - 1;
    while (farthest > i && !canCross(map, npcs, anchor, points[farthest])) farthest--;
    anchor = points[farthest];
    result.push(anchor);
    i = farthest + 1;
  }
  return result;
}

/** Caminho até o ponto exato, ou null se não houver. */
export function pathTo(map: WorldMap, npcs: Npc[], from: Position, to: Position): Position[] | null {
  if (canCross(map, npcs, from, to)) return [to];
  if (!canStand(map, npcs, to)) return null;
  return route(map, npcs, from, (tile) => distance(tile, to) < 1.5 && canCross(map, npcs, tile, to), to);
}

/** Caminho até alcançar o NPC; vazio se já der para conversar daqui. */
export function pathToNpc(map: WorldMap, npcs: Npc[], from: Position, npc: Npc): Position[] | null {
  if (canTalkTo(from, npc)) return [];
  return route(map, npcs, from, (tile) => canTalkTo(tile, npc));
}
