import type { GameState } from '@/domain/entities/GameState';
import { PREPARE_COST } from '@/domain/rules';

export const canPrepare = (state: GameState) =>
  state.scene.type === 'card' && !state.scene.prepared && state.energy >= PREPARE_COST;

/** Gasta energia para juntar informações antes de decidir: ajuda em qualquer teste da situação aberta. */
export function prepare(state: GameState): GameState {
  if (state.scene.type !== 'card' || !canPrepare(state)) return state;
  return { ...state, energy: state.energy - PREPARE_COST, scene: { ...state.scene, prepared: true } };
}
