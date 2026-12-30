import type { Effects } from '../entities/Card';
import type { Change, GameState } from '../entities/GameState';
import { SKILL_IDS } from '../entities/Skill';
import { MAX_FOCUS, MAX_METER, MAX_SKILL } from '../rules';
import { clamp } from './math';

/** Limites de cada medidor, na ordem em que as mudanças são exibidas. */
const METERS = [
  { kind: 'moral', min: -MAX_METER, max: MAX_METER },
  { kind: 'credits', min: 0, max: Infinity },
  { kind: 'reputation', min: 0, max: MAX_METER },
  { kind: 'heat', min: 0, max: MAX_METER },
  { kind: 'xp', min: 0, max: Infinity },
  { kind: 'energy', min: 0, max: MAX_METER },
  { kind: 'focus', min: 0, max: MAX_FOCUS },
] as const;

/** Aplica os efeitos e informa apenas o que mudou de fato, já respeitando os limites. */
export function applyEffects(
  state: GameState,
  effects: Effects = {},
): { state: GameState; changes: Change[] } {
  const next: GameState = { ...state, skills: { ...state.skills } };
  const changes: Change[] = [];

  for (const { kind, min, max } of METERS) {
    next[kind] = clamp(state[kind] + (effects[kind] ?? 0), min, max);
    const value = next[kind] - state[kind];
    if (value) changes.push({ kind, value });
  }
  if (next.moral > state.moral) next.ethicalChoices++;
  if (next.moral < state.moral) next.shadyChoices++;

  for (const skill of SKILL_IDS) {
    next.skills[skill] = clamp(state.skills[skill] + (effects.skills?.[skill] ?? 0), 0, MAX_SKILL);
    const value = next.skills[skill] - state.skills[skill];
    if (value) changes.push({ kind: 'skill', skill, value });
  }

  if (effects.item && !state.items.includes(effects.item)) {
    next.items = [...state.items, effects.item];
    changes.push({ kind: 'item', item: effects.item });
  }
  return { state: next, changes };
}
