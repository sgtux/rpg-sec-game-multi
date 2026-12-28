import type { CareerPath, EndReason, Ending } from '../entities/Career';
import type { GameCatalog } from '../entities/GameCatalog';
import type { Character } from '../entities/GameState';
import { CAREER_END_XP, MAX_METER } from '../rules';
import { clamp } from './math';

export type Alignment = 'white' | 'grey' | 'black';

/** Rótulo de moralidade do personagem; muda antes do rumo da carreira. */
export const alignmentOf = (moral: number): Alignment =>
  moral >= 3 ? 'white' : moral <= -3 ? 'black' : 'grey';

export const careerPathOf = (moral: number): CareerPath =>
  moral >= 4 ? 'white' : moral <= -4 ? 'black' : 'grey';

export const currentLevel = (state: Character, catalog: GameCatalog) =>
  catalog.levels[state.level - 1];

export const isMaxLevel = (state: Character, catalog: GameCatalog) =>
  state.level >= catalog.levels.length;

export const roleTitle = (state: Character, catalog: GameCatalog) =>
  isMaxLevel(state, catalog)
    ? catalog.finalRoles[careerPathOf(state.moral)]
    : currentLevel(state, catalog).name;

export function levelForXp(level: number, xp: number, catalog: GameCatalog): number {
  let next = level;
  while (next < catalog.levels.length && xp >= catalog.levels[next].xp) next++;
  return next;
}

export function xpProgress(state: Character, catalog: GameCatalog) {
  const previous = currentLevel(state, catalog).xp;
  const target = isMaxLevel(state, catalog) ? CAREER_END_XP : catalog.levels[state.level].xp;
  return { target, ratio: clamp((state.xp - previous) / (target - previous), 0, 1) };
}

export function findEndReason(state: Character, catalog: GameCatalog): EndReason | null {
  if (state.heat >= MAX_METER) return 'arrested';
  if (isMaxLevel(state, catalog) && state.xp >= CAREER_END_XP) return 'career';
  if (state.week > state.maxWeeks) return 'timeout';
  return null;
}

export function endingFor(reason: EndReason, moral: number, catalog: GameCatalog): Ending {
  if (reason === 'arrested') return catalog.endings.arrested;
  const ending = catalog.endings[careerPathOf(moral)];
  if (reason === 'career') return ending;
  return {
    ...ending,
    title: `${ending.title} (fim da temporada)`,
    text: `A temporada acabou e você ainda não fechou a carreira. ${ending.text}`,
  };
}
