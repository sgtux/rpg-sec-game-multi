import type { GameState } from '../entities/GameState';
import { SKILL_IDS, type Skills } from '../entities/Skill';
import { STARTING_ENERGY } from '../rules';

/** Completa uma partida salva por uma versão anterior, sem mexer no que ela já tem. */
export function upgradeGame(saved: GameState): GameState {
  // O tipo descreve a versão atual, mas um arquivo antigo pode não ter os campos novos.
  const old: Partial<GameState> = saved;
  return {
    ...saved,
    skills: Object.fromEntries(SKILL_IDS.map((id) => [id, old.skills?.[id] ?? 1])) as Skills,
    energy: old.energy ?? STARTING_ENERGY,
    focus: old.focus ?? 0,
    notebook: old.notebook ?? [...new Set(saved.seenCardIds)].map((cardId) => ({ cardId, week: saved.week, reviewed: false })),
    scheduled: old.scheduled ?? [],
    bought: old.bought ?? [],
    lastCrisisWeek: old.lastCrisisWeek ?? null,
  };
}
