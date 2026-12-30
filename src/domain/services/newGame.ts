import type { OriginId } from '../entities/Career';
import type { GameCatalog } from '../entities/GameCatalog';
import type { Character } from '../entities/GameState';
import { SKILL_IDS, type Skills } from '../entities/Skill';
import { STARTING_CREDITS, STARTING_ENERGY, type GameDuration } from '../rules';

/** Personagem recém-criado, ainda sem carta sorteada. */
export function createCharacter(
  playerName: string,
  originId: OriginId,
  maxWeeks: GameDuration,
  catalog: GameCatalog,
): Character {
  const origin = catalog.origins[originId];
  const skills = Object.fromEntries(
    SKILL_IDS.map((id) => [id, 1 + (origin.skills[id] ?? 0)]),
  ) as Skills;
  return {
    playerName,
    originId,
    week: 1,
    maxWeeks,
    level: 1,
    xp: 0,
    credits: STARTING_CREDITS,
    reputation: 0,
    heat: 0,
    moral: origin.moral,
    energy: STARTING_ENERGY,
    focus: 0,
    skills,
    items: [],
    seenCardIds: [],
    lastCardId: null,
    lastNpcId: null,
    notebook: [],
    scheduled: [],
    bought: [],
    lastCrisisWeek: null,
    log: [],
    moralHistory: [origin.moral],
    ethicalChoices: 0,
    shadyChoices: 0,
  };
}
