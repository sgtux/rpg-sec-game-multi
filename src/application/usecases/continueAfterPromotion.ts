import type { GameCatalog } from '@/domain/entities/GameCatalog';
import type { GameState } from '@/domain/entities/GameState';
import { drawEvent, drawScheduled } from '@/domain/services/deck';

export function continueAfterPromotion(state: GameState, catalog: GameCatalog): GameState {
  if (state.scene.type !== 'promotion') return state;
  return drawEvent(state, catalog) ?? drawScheduled(state, catalog) ?? { ...state, scene: { type: 'city' } };
}
