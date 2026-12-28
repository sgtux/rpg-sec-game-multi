import { describe, expect, it } from 'vitest';
import { City } from '@/application/city/City';
import type { SavedPlayer } from '@/application/ports/PlayerRepository';
import type { NewGameInput } from '@/application/usecases/startGame';
import { findChoiceBlock } from '@/domain/services/choices';
import { findCard } from '@/domain/services/deck';
import type { Position } from '@/domain/entities/World';
import {
  BODY_RADIUS, canCross, canStand, canTalkTo, distance, isWalkable, pathTo, pathToNpc, RUN_SPEED, slide,
} from '@/domain/services/movement';
import type { RandomSource } from '@/domain/services/random';
import { catalog } from '@/infrastructure/content/catalog';
import { cityMap } from '@/infrastructure/content/city/map';
import { npcs } from '@/infrastructure/content/city/npcs';
import { SOLUTIONS } from './solutions';

function seeded(seed: number): RandomSource {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 2 ** 32;
  };
}
const input: NewGameInput = { playerName: '', originId: 'auto', maxWeeks: 40, outfit: 'capuz' };
const createCity = (random: RandomSource = seeded(1)) => new City({ catalog, map: cityMap, npcs, random });
const saveOf = ({ game, position, outfit }: SavedPlayer): SavedPlayer => ({ game, position, outfit });

/** Leva o jogador direto para o lado do NPC, sem testar a caminhada. */
function standBy(city: City, id: string, npcId: string) {
  const npc = npcs.find((n) => n.id === npcId)!;
  city.players.get(id)!.position = { x: npc.position.x + 1, y: npc.position.y };
}

describe('conteúdo da cidade', () => {
  it('oferece cada carta comum em exatamente um NPC e nenhum evento especial', () => {
    const offered = npcs.flatMap((npc) => npc.cardIds).sort();
    const regular = catalog.cards.filter((card) => !card.triggeredWhen).map((card) => card.id).sort();
    expect(offered).toEqual(regular);
  });

  it('tem recepcionista e segurança em cada empresa nova, e quadrinhos para as situações deles', () => {
    for (const name of ['Banco Cedro', 'Clínica Íris']) {
      const place = cityMap.places.find((p) => p.name === name)!;
      const staff = npcs.filter(({ position: { x, y } }) =>
        x > place.x && x < place.x + place.width - 1 && y > place.y && y < place.y + place.height - 1);
      expect(staff.map((npc) => npc.role).sort(), name).toEqual(['Recepcionista', 'Segurança']);
      for (const id of staff.flatMap((npc) => npc.cardIds)) expect(catalog.comics[id], id).toBeDefined();
    }
  });

  it('tem uma placa ao lado da porta de cada lugar, sem fechar a passagem', () => {
    for (const { name, description, sign } of cityMap.places) {
      expect(description.length, name).toBeGreaterThan(0);
      expect(description.length, name).toBeLessThanOrEqual(20);
      const row = [0, 1, 2, 3, 4].map((i) => cityMap.objects[sign.y * cityMap.width + sign.x + i]);
      expect(row, name).toEqual(['sign', 'sign', null, null, null]);
    }
  });

  it('tem caminho da praça até cada NPC', () => {
    expect(isWalkable(cityMap, npcs, cityMap.spawn)).toBe(true);
    for (const npc of npcs) {
      expect(cityMap.objects[npc.position.y * cityMap.width + npc.position.x], npc.name).toBeNull();
      const path = pathToNpc(cityMap, npcs, cityMap.spawn, npc);
      expect(path?.length, npc.name).toBeGreaterThan(0);
      expect(canTalkTo(path!.at(-1)!, npc), npc.name).toBe(true);
    }
  });
});

describe('movimento', () => {
  const DIAGONAL = Math.SQRT1_2;

  /** Anda como o navegador: desliza a cada quadro e avisa o servidor a cada três. */
  function walk(city: City, id: string, dx: number, dy: number, seconds: number, speed = RUN_SPEED) {
    const player = city.players.get(id)!;
    let { position } = player;
    let refused = 0;
    const start = player.movedAt;
    for (let frame = 1; frame <= seconds * 60; frame++) {
      position = slide(cityMap, npcs, position, (dx * speed) / 60, (dy * speed) / 60);
      if (frame % 3 === 0 && !city.move(id, position, 0, start + (frame * 1000) / 60)) refused++;
    }
    return refused;
  }

  function createWalker(position: Position) {
    const city = createCity();
    const { player } = city.enter('a', 'conta', null, input)!;
    player.position = position;
    return { city, player };
  }

  it('anda para os oito lados na mesma velocidade', () => {
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) {
      const start = { x: 35, y: 16.5 };
      const { city, player } = createWalker(start);
      const length = Math.hypot(dx, dy);
      expect(walk(city, 'a', dx / length, dy / length, 0.5)).toBe(0);
      expect(distance(start, player.position)).toBeCloseTo(RUN_SPEED / 2, 1);
    }
  });

  it('recusa quem passa da velocidade de corrida', () => {
    const { city, player } = createWalker({ x: 2, y: 16 });
    const start = player.position;
    for (let now = 0; now <= 5000; now += 50) {
      const { x, y } = player.position;
      city.move('a', { x: x + 0.7, y }, 0, now);
    }
    // Cinco segundos de corrida, mais as folgas para a rede.
    expect(distance(start, player.position)).toBeLessThan(RUN_SPEED * 5 * 1.05 + 3.1);
    expect(city.move('a', { x: 60, y: 16 }, 0, 60_000)).toBe(false);
  });

  it('desliza nas paredes sem atravessar nem ser corrigido', () => {
    // Parede de baixo do Escritório, vinda da calçada na diagonal.
    const { city, player } = createWalker({ x: 11.3, y: 12.5 });
    expect(walk(city, 'a', DIAGONAL, -DIAGONAL, 0.8)).toBe(0);
    expect(player.position.x).toBeGreaterThan(13);
    expect(player.position.y).toBeCloseTo(11.5 + BODY_RADIUS, 2);

    expect(city.move('a', { x: player.position.x, y: 10 }, 0, 60_000)).toBe(false);
    expect(city.move('a', { x: player.position.x, y: 11 }, 0, 60_000)).toBe(false);
  });

  it('nunca prende nem tira do lugar quem anda sem rumo', () => {
    const random = seeded(9);
    const { city, player } = createWalker(cityMap.spawn);
    const visited = new Set<string>();
    for (let i = 0; i < 1500; i++) {
      const angle = random() * Math.PI * 2;
      expect(walk(city, 'a', Math.sin(angle), Math.cos(angle), 0.6)).toBe(0);
      expect(canStand(cityMap, npcs, player.position)).toBe(true);
      visited.add(`${Math.round(player.position.x)},${Math.round(player.position.y)}`);
    }
    expect(visited.size).toBeGreaterThan(300);
  });

  it('leva até qualquer ponto livre por linhas que não tocam em nada', () => {
    const random = seeded(4);
    let from: Position = cityMap.spawn;
    for (let i = 0; i < 300; i++) {
      const goal = { x: random() * (cityMap.width - 1), y: random() * (cityMap.height - 1) };
      if (!canStand(cityMap, npcs, goal)) continue;
      const path = pathTo(cityMap, npcs, from, goal);
      if (!path) throw new Error(`sem caminho até ${goal.x},${goal.y}`);
      expect(path.at(-1)).toEqual(goal);
      for (const point of path) {
        expect(canCross(cityMap, npcs, from, point)).toBe(true);
        from = point;
      }
    }
  });

  it('não anda com uma situação aberta', () => {
    const { city, player } = createWalker(cityMap.spawn);
    standBy(city, 'a', 'marta');
    city.talk('a', 'marta');
    expect(player.game.scene.type).toBe('card');
    const { x, y } = player.position;
    expect(city.move('a', { x, y: y + 0.1 }, 0, 10_000)).toBe(false);
  });
});

describe('conversa e situações', () => {
  it('só atende de perto e pede outra pessoa antes de repetir', () => {
    const city = createCity();
    city.enter('a', 'conta', null, input);
    const player = city.players.get('a')!;
    city.talk('a', 'marta');
    expect(player.game.scene.type).toBe('city');

    standBy(city, 'a', 'marta');
    city.talk('a', 'marta');
    const { scene } = player.game;
    if (scene.type !== 'card') throw new Error('deveria abrir uma carta');
    const card = findCard(catalog, scene.cardId);
    city.choose('a', card.choices.findIndex((choice) => !findChoiceBlock(player.game, choice)));
    if (player.game.scene.type === 'terminal') {
      city.runCommand('a', 'exit');
      city.proceed('a');
    }
    city.proceed('a');
    expect(player.game.week).toBe(2);
    if (player.game.scene.type !== 'city') return;
    expect(city.talk('a', 'marta')?.speaker).toBe('Marta');
    expect(player.game.scene.type).toBe('city');
  });

  it('limpa e limita as mensagens', () => {
    const city = createCity();
    city.enter('a', 'conta', null, input);
    expect(city.say('a', '  oi\u200b\n  gente ', 0)?.text).toBe('oi gente');
    expect(city.say('a', '   ', 0)).toBeNull();
    expect(city.say('a', 'x'.repeat(500), 0)?.text).toHaveLength(120);
    const sent = Array.from({ length: 20 }, () => city.say('a', 'spam', 0)).filter(Boolean);
    expect(sent.length).toBeLessThan(4);
  });
});

describe('entrada', () => {
  it('distingue nomes iguais e impede imitar um NPC', () => {
    const city = createCity();
    expect(city.enter('a', '1', null, input)!.player.name).toBe('Elliot Alderson');
    expect(city.enter('b', '2', null, input)!.player.name).toBe('Elliot Alderson 2');
    expect(city.enter('c', '3', null, { ...input, playerName: 'marta' })!.player.name).toBe('marta 2');
  });

  it('continua a partida salva e retira a sessão anterior da mesma conta', () => {
    const city = createCity();
    const first = city.enter('a', 'conta', null, input)!.player;
    standBy(city, 'a', 'iara');
    city.talk('a', 'iara');
    const again = city.enter('b', 'conta', null)!;
    expect(again.replaced).toBe(first);
    expect(again.player.game).toBe(first.game);
    expect(city.players.size).toBe(1);

    const resumed = createCity().enter('c', 'conta', saveOf(again.player))!.player;
    expect(resumed.position).toEqual(first.position);
    expect(resumed.game.scene.type).toBe('card');
    expect(createCity().enter('d', 'conta', null)).toBeNull();
  });
});

describe('carreiras completas', () => {
  it('1.500 partidas chegam ao fim sem travar', () => {
    const endings: Record<string, number> = {};
    for (let seed = 1; seed <= 1500; seed++) {
      const random = seeded(seed * 7919);
      const city = createCity(random);
      const maxWeeks = ([10, 20, 30, 40] as const)[seed % 4];
      const { player } = city.enter('a', 'conta', null, { ...input, maxWeeks })!;
      for (let turn = 0; player.game.scene.type !== 'end'; turn++) {
        if (turn > 300) throw new Error(`partida ${seed} travou em ${player.game.scene.type}`);
        const { scene } = player.game;
        if (scene.type === 'city') {
          const available = npcs.filter((npc) => npc.id !== player.game.lastNpcId);
          const npc = available[Math.floor(random() * available.length)];
          standBy(city, 'a', npc.id);
          city.talk('a', npc.id);
        } else if (scene.type === 'card') {
          const { choices } = findCard(catalog, scene.cardId);
          const open = choices.flatMap((choice, i) => (findChoiceBlock(player.game, choice) ? [] : [i]));
          city.choose('a', open[Math.floor(random() * open.length)]);
        } else if (scene.type === 'terminal' && !scene.session.outcome) {
          const { task } = findCard(catalog, scene.cardId).choices[scene.choiceIndex].terminal!;
          for (const line of random() < 0.6 ? SOLUTIONS[task] : ['exit']) city.runCommand('a', line);
        } else city.proceed('a');
        expect(player.game).not.toBeUndefined();
      }
      endings[player.game.scene.reason] = (endings[player.game.scene.reason] ?? 0) + 1;
    }
    console.log('finais:', endings);
    expect(Object.values(endings).reduce((a, b) => a + b)).toBe(1500);
  });
});
