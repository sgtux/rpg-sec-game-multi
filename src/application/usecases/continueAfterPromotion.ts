import type { GameCatalog } from '@/domain/entities/GameCatalog';
import type { GameState } from '@/domain/entities/GameState';
import { drawEvent } from '@/domain/services/deck';

export function continueAfterPromotion(state: GameState, catalog: GameCatalog): GameState {
  if (state.scene.type !== 'promotion') return state;
  return drawEvent(state, catalog) ?? { ...state, scene: { type: 'city' } };
}
