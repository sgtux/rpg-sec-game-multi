import { describe, expect, it } from 'vitest';
import { City, type CityPlayer } from '@/application/city/City';
import { startGame, type NewGameInput } from '@/application/usecases/startGame';
import { npcStatus } from '@/application/usecases/talkToNpc';
import { CRISIS_ROLES } from '@/domain/entities/Crisis';
import type { CapacityExercise } from '@/domain/entities/Exercise';
import type { GameState, Scene } from '@/domain/entities/GameState';
import { MAX_METER, PREPARE_BONUS, PREPARE_COST, STARTING_ENERGY } from '@/domain/rules';
import { drawScheduled, findCard } from '@/domain/services/deck';
import { checkExercise, consequencesOf } from '@/domain/services/exercise';
import { drawReview } from '@/domain/services/notebook';
import { upgradeGame } from '@/domain/services/upgradeGame';
import { capacityExercises } from '@/infrastructure/content/capacity';
import { catalog } from '@/infrastructure/content/catalog';
import { cityMap } from '@/infrastructure/content/city/map';
import { npcs } from '@/infrastructure/content/city/npcs';
import { seeded, solve, standBy } from './player';

const input: NewGameInput = { playerName: '', originId: 'auto', maxWeeks: 40, outfit: 'capuz' };

function createPlayer(changes: Partial<GameState> = {}): { city: City; player: CityPlayer } {
  const city = new City({ catalog, map: cityMap, npcs, random: seeded(3) });
  const { player } = city.enter('a', 'conta', null, input)!;
  player.game = { ...player.game, ...changes };
  return { city, player };
}

function sceneOf<T extends Scene['type']>({ game }: CityPlayer, type: T): Extract<Scene, { type: T }> {
  if (game.scene.type !== type) throw new Error(`esperava ${type}, veio ${game.scene.type}`);
  return game.scene as Extract<Scene, { type: T }>;
}

describe('lições', () => {
  it('existem para cada carta, com opções, fonte e revisão válidas', () => {
    expect(Object.keys(catalog.lessons).sort()).toEqual(catalog.cards.map(({ id }) => id).sort());
    for (const card of catalog.cards) {
      const { best, source, review, text, others } = catalog.lessons[card.id];
      expect(best.length, card.id).toBeGreaterThan(0);
      for (const index of best) expect(card.choices[index], card.id).toBeDefined();
      expect(catalog.sources[source], `${card.id}: ${source}`).toBeDefined();
      expect(new Set(review.options).size, card.id).toBe(3);
      expect(text && others, card.id).toBeTruthy();
      expect(catalog.comics[card.id], card.id).toBeDefined();
    }
  });

  it('voltam como pergunta semanas depois, e o acerto rende experiência', () => {
    const cardId = catalog.cards[0].id;
    const { city, player } = createPlayer({ week: 8, notebook: [{ cardId, week: 2, reviewed: false }] });
    const review = drawReview(player.game)!;
    player.game = review;
    const { order } = sceneOf(player, 'review');
    const { xp } = player.game;
    city.choose('a', order.indexOf(1));
    expect(player.game.xp).toBe(xp);
    expect(player.game.notebook[0].reviewed).toBe(false);
    city.choose('a', order.indexOf(0));
    expect(player.game.xp).toBe(xp);

    player.game = review;
    city.choose('a', order.indexOf(0));
    expect(player.game.xp).toBe(xp + 1);
    expect(player.game.notebook[0].reviewed).toBe(true);
    city.proceed('a');
    expect(player.game.scene.type).toBe('city');
    expect(drawReview({ ...player.game, week: 9 })).toBeNull();
  });
});

describe('preparo', () => {
  it('gasta energia uma vez e soma no teste', () => {
    const card = catalog.cards.find(({ choices }) => choices.some(({ check, requires, cost }) => check && !requires && !cost))!;
    const index = card.choices.findIndex(({ check, requires, cost }) => check && !requires && !cost);
    const { city, player } = createPlayer({ scene: { type: 'card', cardId: card.id }, focus: 1 });
    city.prepare('a');
    city.prepare('a');
    expect(player.game.energy).toBe(STARTING_ENERGY - PREPARE_COST);
    city.choose('a', index);
    const { result } = sceneOf(player, 'result');
    expect(result.roll!.extras).toEqual([{ label: 'preparo', value: PREPARE_BONUS }, { label: 'foco', value: 1 }]);
    expect(player.game.focus).toBe(0);
    expect(player.game.notebook.map(({ cardId }) => cardId)).toContain(card.id);
  });
});

describe('exercícios', () => {
  it('têm solução, e cada um é usado por uma carta', () => {
    for (const [id, exercise] of Object.entries(catalog.exercises)) {
      const answers = solve(exercise);
      expect(answers, id).not.toBeNull();
      expect(checkExercise(exercise, answers!)?.passed, id).toBe(true);
      expect(catalog.cards.some(({ choices }) => choices.some((choice) => choice.exercise === id)), id).toBe(true);
    }
  });

  it('recusam entregas inválidas', () => {
    for (const exercise of Object.values(catalog.exercises)) {
      expect(checkExercise(exercise, [99])).toBeNull();
      if (exercise.kind === 'budget') {
        expect(checkExercise(exercise, exercise.investments.map((_, i) => i))).toBeNull();
        expect(checkExercise(exercise, [0, 0])).toBeNull();
      }
    }
  });

  it('de pico têm um só plano que atende, e explicam por que os outros falham', () => {
    for (const [id, exercise] of Object.entries(capacityExercises)) {
      const reports = exercise.plans.map((_, i) => checkExercise(exercise, [i])!);
      expect(reports.filter(({ passed }) => passed), id).toHaveLength(1);
      for (const { passed, lines } of reports) expect(lines.every(({ ok }) => ok), id).toBe(passed);
      expect(checkExercise(exercise, [])).toBeNull();
    }
  });

  it('de pico acham o gargalo, a falha e a espera na fila', () => {
    const { picoloja, picoinscricao, picopagamento } = capacityExercises;
    const okLines = (exercise: CapacityExercise, plan: number) => checkExercise(exercise, [plan])!.lines.map(({ ok }) => ok);
    // Servidores sobrando não salvam um banco no limite.
    expect(okLines(picoloja, 1)).toEqual([true, false, true, true]);
    // A conta exata não sobrevive à queda de um servidor.
    expect(okLines(picopagamento, 0)).toEqual([false, true, true, true]);
    // (900 − 180) pedidos/s por 10 min, atendidos a 180/s.
    expect(checkExercise(picoinscricao, [3])!.lines[1].text).toContain('até 40 min');
    const impatient = { ...picoinscricao, demand: { ...picoinscricao.demand, maxWait: 39 } };
    expect(okLines(impatient, 3)).toEqual([true, false, true, true]);
  });

  it('o que fica fora do orçamento cobra a conta semanas depois', () => {
    const card = catalog.cards.find(({ choices }) => choices.some(({ exercise }) => exercise === 'orcamento'))!;
    const choiceIndex = card.choices.findIndex(({ exercise }) => exercise === 'orcamento');
    const { city, player } = createPlayer({ week: 5, credits: 9000, reputation: 10, scene: { type: 'card', cardId: card.id } });
    city.choose('a', choiceIndex);
    sceneOf(player, 'exercise');
    city.submitExercise('a', [0]);
    expect(sceneOf(player, 'exercise').report?.passed).toBe(false);
    const expected = consequencesOf(catalog.exercises.orcamento, [0]);
    expect(expected.length).toBeGreaterThan(0);
    expect(player.game.scheduled.map(({ cardId }) => cardId)).toEqual(expected);
    for (const id of expected) expect(findCard(catalog, id).scheduled).toBe(true);
    const later = drawScheduled({ ...player.game, week: 8 }, catalog)!;
    expect(later.scene).toMatchObject({ type: 'card', cardId: expected[0] });
    expect(later.scheduled).toHaveLength(expected.length - 1);
    city.proceed('a');
    expect(sceneOf(player, 'result').result.succeeded).toBe(false);
  });
});

describe('lojas', () => {
  it('têm produtos com preço e efeito, e atendente na cidade', () => {
    const sold = new Set(Object.values(catalog.shops).flatMap(({ productIds }) => productIds));
    expect([...sold].sort()).toEqual(Object.keys(catalog.products).sort());
    for (const id of Object.keys(catalog.shops)) expect(npcs.some(({ shopId }) => shopId === id), id).toBe(true);
    for (const { price, effects } of Object.values(catalog.products)) {
      expect(price).toBeGreaterThan(0);
      expect(Object.keys(effects).length).toBeGreaterThan(0);
    }
  });

  it('vendem uma vez por semana, sem fechar a semana', () => {
    const { city, player } = createPlayer({ energy: 1 });
    standBy(city, 'a', 'jorge');
    city.talk('a', 'jorge');
    const { credits, week } = player.game;
    city.buy('a', 'refrigerante');
    city.buy('a', 'refrigerante');
    city.buy('a', 'notebook');
    expect(player.game.credits).toBe(credits - catalog.products.refrigerante.price);
    expect(player.game.energy).toBe(2);
    city.proceed('a');
    expect(player.game.scene.type).toBe('city');
    expect(player.game.week).toBe(week);
    city.talk('a', 'jorge');
    expect(player.game.scene.type).toBe('shop');
  });

  it('não vendem fiado, não repetem equipamento e não passam do limite de energia', () => {
    const { city, player } = createPlayer({ credits: 400, energy: MAX_METER });
    standBy(city, 'a', 'lia');
    city.talk('a', 'lia');
    city.buy('a', 'laboratorio');
    expect(player.game.credits).toBe(400);
    city.buy('a', 'chave');
    expect(player.game.items).toContain('chave');
    player.game = { ...player.game, credits: 400, bought: [] };
    city.buy('a', 'chave');
    expect(player.game.credits).toBe(400);
    city.proceed('a');
    standBy(city, 'a', 'jorge');
    city.talk('a', 'jorge');
    city.buy('a', 'marmita');
    expect(player.game.energy).toBe(MAX_METER);
  });
});

describe('cargos', () => {
  it('abrem o jurídico, as finanças e o conselho aos poucos', () => {
    for (const npc of npcs.filter(({ access }) => access)) {
      const { city, player } = createPlayer({ level: npc.access!.minLevel - 1 });
      standBy(city, 'a', npc.id);
      expect(city.talk('a', npc.id)?.text).toBe(npc.access!.refusal);
      expect(player.game.scene.type).toBe('city');
      player.game = { ...player.game, level: npc.access!.minLevel };
      expect(npcStatus(player.game, npc)).toBe('free');
      city.talk('a', npc.id);
      expect(player.game.scene.type).toBe('card');
    }
  });
});

describe('partidas antigas', () => {
  it('ganham os campos novos sem perder o que tinham', () => {
    const game = startGame(input, catalog);
    const seen = catalog.cards[0].id;
    const old = { ...game, week: 9, credits: 4321, seenCardIds: [seen] } as Partial<GameState>;
    for (const key of ['energy', 'focus', 'notebook', 'scheduled', 'bought', 'lastCrisisWeek'] as const) delete old[key];
    old.skills = { programming: 3, network: 2, social: 1, crypto: 1, forensics: 4 } as GameState['skills'];
    const next = upgradeGame(old as GameState);
    expect(next).toMatchObject({ week: 9, credits: 4321, energy: STARTING_ENERGY, focus: 0, scheduled: [], bought: [] });
    expect(next.skills).toMatchObject({ forensics: 4, governance: 1, leadership: 1, business: 1 });
    expect(next.notebook).toEqual([{ cardId: seen, week: 9, reviewed: false }]);
    expect(upgradeGame(next)).toEqual(next);
  });
});

describe('crise em grupo', () => {
  const { crisis } = catalog;

  it('tem uma melhor resposta para cada papel em cada etapa', () => {
    for (const { questions } of crisis.stages) {
      for (const role of CRISIS_ROLES) {
        expect(questions[role].options.map(({ points }) => points).sort()).toEqual([0, 1, 2]);
      }
    }
  });

  const bestFor = (stage: number, role: (typeof CRISIS_ROLES)[number]) =>
    crisis.stages[stage].questions[role].options.findIndex(({ points }) => points === 2);

  it('junta papéis diferentes, esconde respostas e premia a equipe', () => {
    const { city, player } = createPlayer();
    const other = city.enter('b', 'outra', null, input)!.player;
    expect(city.joinCrisis('a', 'technical', 0)).toBe('opened');
    expect(city.joinCrisis('b', 'technical', 0)).toBeNull();
    expect(city.joinCrisis('b', 'legal', 0)).toBe('joined');
    expect(city.nextCrisisPhase('b', 0)).toBe(false);
    const xp = [player.game.xp, other.game.xp];
    city.nextCrisisPhase('a', 0);
    for (let stage = 0; stage < crisis.stages.length; stage++) {
      expect(city.crisisView(0)).toMatchObject({ phase: 'question', stage });
      city.answerCrisis('a', bestFor(stage, 'technical'), 0);
      expect(city.crisisView(0)!.answeredIds).toEqual(['a']);
      expect(city.crisisView(0)!.members[0].answers).toHaveLength(stage);
      city.answerCrisis('b', bestFor(stage, 'legal'), 0);
      expect(city.crisisView(0)!.phase).toBe('feedback');
      city.nextCrisisPhase('a', 0);
    }
    expect(city.crisisView(0)!.phase).toBe('done');
    expect(player.game.xp).toBe(xp[0] + 4);
    expect(other.game.xp).toBe(xp[1] + 4);
    expect(player.game.skills.network).toBeGreaterThan(startGame(input, catalog).skills.network);
  });

  it('segue sem quem não responde ou saiu, e só premia de novo depois de um intervalo', () => {
    const { city, player } = createPlayer();
    city.enter('b', 'outra', null, input);
    let now = 0;
    function runAlone() {
      city.joinCrisis('a', 'business', now);
      city.nextCrisisPhase('a', now);
      for (let i = 0; i < 20 && city.crisisView(now)?.phase !== 'done'; i++) city.tickCrisis((now += 100_000));
      expect(city.crisisView(now)!.members[0].answers).toEqual([null, null, null]);
      city.tickCrisis((now += 100_000));
      expect(city.crisisView(now)).toBeNull();
    }
    const { xp } = player.game;
    runAlone();
    expect(player.game.xp).toBe(xp + 1);
    runAlone();
    expect(player.game.xp).toBe(xp + 1);

    city.joinCrisis('a', 'business', now);
    city.joinCrisis('b', 'legal', now);
    city.leave('a');
    expect(city.crisisView(now)!.hostId).toBe('b');
  });
});
