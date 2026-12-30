import type { City } from '@/application/city/City';
import { npcStatus } from '@/application/usecases/talkToNpc';
import { canPrepare } from '@/application/usecases/prepare';
import type { Exercise } from '@/domain/entities/Exercise';
import type { Npc } from '@/domain/entities/World';
import { findChoiceBlock } from '@/domain/services/choices';
import { findCard } from '@/domain/services/deck';
import { checkExercise, findExercise } from '@/domain/services/exercise';
import type { RandomSource } from '@/domain/services/random';
import { catalog } from '@/infrastructure/content/catalog';
import { npcs } from '@/infrastructure/content/city/npcs';
import { SOLUTIONS } from './solutions';

export function seeded(seed: number): RandomSource {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 2 ** 32;
  };
}

/** Resposta aprovada de um exercício, achada por busca. */
export function solve(exercise: Exercise): number[] | null {
  if (exercise.kind === 'risks') {
    return exercise.risks.flatMap(({ likelihood, impact, treatments }) => [likelihood, impact, treatments[0]]);
  }
  if (exercise.kind === 'briefing') {
    return exercise.questions.map(({ options }) => options.findIndex(({ good }) => good));
  }
  if (exercise.kind === 'capacity') {
    const best = exercise.plans.findIndex((_, i) => checkExercise(exercise, [i])?.passed);
    return best < 0 ? null : [best];
  }
  for (let mask = 0; mask < 2 ** exercise.investments.length; mask++) {
    const chosen = exercise.investments.flatMap((_, i) => (mask & (1 << i) ? [i] : []));
    if (checkExercise(exercise, chosen)?.passed) return chosen;
  }
  return null;
}

/** Entrega válida qualquer, sem pensar. */
const careless = (exercise: Exercise): number[] => {
  if (exercise.kind === 'budget') return [];
  if (exercise.kind === 'capacity') return [0];
  return Array<number>(exercise.kind === 'risks' ? exercise.risks.length * 3 : exercise.questions.length).fill(0);
};

/** Leva o jogador direto para o lado do NPC, sem testar a caminhada. */
export function standBy(city: City, id: string, npcId: string) {
  const npc = npcs.find((n) => n.id === npcId)!;
  city.players.get(id)!.position = { x: npc.position.x + 1, y: npc.position.y };
}

const pick = <T>(list: T[], random: RandomSource) => list[Math.floor(random() * list.length)];

/** Joga uma vez, do jeito cuidadoso (segue as lições, come e se prepara) ou ao acaso. */
export function playTurn(city: City, id: string, style: 'careful' | 'random', random: RandomSource) {
  const { game } = city.players.get(id)!;
  const { scene } = game;
  const isCareful = style === 'careful';
  switch (scene.type) {
    case 'city': {
      const isOpen = (npc: Npc) => npcStatus(game, npc) === 'free';
      const isHungry = isCareful && game.energy <= 4 && game.credits > 60 && !game.bought.includes('marmita');
      const npc = isHungry
        ? npcs.find((n) => n.id === 'jorge')!
        : pick(npcs.filter((n) => isOpen(n) && (!isCareful || (!n.shopId && n.id !== 'zero'))), random);
      standBy(city, id, npc.id);
      city.talk(id, npc.id);
      return;
    }
    case 'shop': {
      const { productIds } = catalog.shops[scene.shopId];
      city.buy(id, isCareful ? 'marmita' : pick(productIds, random));
      city.proceed(id);
      return;
    }
    case 'card': {
      if (isCareful && canPrepare(game) && game.energy > 4) city.prepare(id);
      const { choices } = findCard(catalog, scene.cardId);
      const open = choices.flatMap((choice, i) => (findChoiceBlock(game, choice) ? [] : [i]));
      const best = open.filter((i) => catalog.lessons[scene.cardId].best.includes(i));
      city.choose(id, isCareful && best.length ? best[0] : pick(open, random));
      return;
    }
    case 'terminal': {
      if (scene.session.outcome) return void city.proceed(id);
      const { task } = findCard(catalog, scene.cardId).choices[scene.choiceIndex].terminal!;
      for (const line of isCareful || random() < 0.6 ? SOLUTIONS[task] : ['exit']) city.runCommand(id, line);
      if (city.players.get(id)!.game.scene.type === 'terminal') city.runCommand(id, 'exit');
      return;
    }
    case 'exercise': {
      if (scene.report) return void city.proceed(id);
      const exercise = findExercise(catalog, findCard(catalog, scene.cardId).choices[scene.choiceIndex].exercise!);
      city.submitExercise(id, isCareful || random() < 0.5 ? solve(exercise)! : careless(exercise));
      return;
    }
    case 'review':
      if (scene.answer !== null) city.proceed(id);
      else city.choose(id, isCareful ? scene.order.indexOf(0) : Math.floor(random() * 3));
      return;
    default:
      city.proceed(id);
  }
}
