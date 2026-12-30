import type { GameState } from '@/domain/entities/GameState';
import type { Npc } from '@/domain/entities/World';
import { npcStatus } from './talkToNpc';

/** Abaixo disto vale comer antes de seguir. */
const HUNGRY_ENERGY = 3;

export interface Suggestion {
  npc: Npc;
  reason: 'food' | 'learn';
}

/** Próximo passo para quem segue o guia: comer se estiver sem energia, ou aprender algo ainda não visto. */
export function suggestNpc(state: GameState, npcs: Npc[]): Suggestion | null {
  const open = npcs.filter((npc) => npcStatus(state, npc) === 'free');
  const food = open.find(({ sellsFood }) => sellsFood);
  if (food && state.energy <= HUNGRY_ENERGY) return { npc: food, reason: 'food' };
  // Quem oferece atalhos desonestos continua na cidade, mas o guia não leva até lá.
  const teachers = open.filter(({ shopId, isTempter }) => !shopId && !isTempter);
  if (!teachers.length) return null;
  const withNews = teachers.filter(({ cardIds }) => cardIds.some((id) => !state.seenCardIds.includes(id)));
  const choices = withNews.length ? withNews : teachers;
  return { npc: choices[(state.week - 1) % choices.length], reason: 'learn' };
}
