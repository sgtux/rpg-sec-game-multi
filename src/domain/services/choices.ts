import type { Choice, SkillCheck } from '../entities/Card';
import type { GameCatalog } from '../entities/GameCatalog';
import type { Character, Roll } from '../entities/GameState';
import type { ItemId } from '../entities/Item';
import type { SkillId } from '../entities/Skill';
import { rollDie, type RandomSource } from './random';

export type ChoiceBlock =
  | { reason: 'item'; item: ItemId }
  | { reason: 'reputation'; required: number }
  | { reason: 'credits'; missing: number };

/** Motivo pelo qual a opção está indisponível, ou null se pode ser escolhida. */
export function findChoiceBlock(state: Character, choice: Choice): ChoiceBlock | null {
  const { requires, cost = 0 } = choice;
  if (requires?.item && !state.items.includes(requires.item)) {
    return { reason: 'item', item: requires.item };
  }
  if (requires?.reputation && state.reputation < requires.reputation) {
    return { reason: 'reputation', required: requires.reputation };
  }
  if (state.credits < cost) return { reason: 'credits', missing: cost - state.credits };
  return null;
}

export const itemBonus = (state: Character, skill: SkillId, catalog: GameCatalog) =>
  state.items.reduce((sum, id) => sum + (catalog.items[id].bonus[skill] ?? 0), 0);

export function rollCheck(
  state: Character,
  check: SkillCheck,
  catalog: GameCatalog,
  random: RandomSource,
): Roll {
  const die = rollDie(random);
  const skillValue = state.skills[check.skill];
  const bonus = itemBonus(state, check.skill, catalog);
  return {
    die,
    skill: check.skill,
    skillValue,
    itemBonus: bonus,
    difficulty: check.difficulty,
    total: die + skillValue + bonus,
  };
}
