import type { GameCatalog } from '@/domain/entities/GameCatalog';
import type { GameState } from '@/domain/entities/GameState';
import type { Npc } from '@/domain/entities/World';
import { drawCard } from '@/domain/services/deck';
import type { RandomSource } from '@/domain/services/random';

/** O NPC já foi atendido na última semana e só fala de novo depois de outro. */
export const isNpcBusy = (state: GameState, npc: Npc) => state.lastNpcId === npc.id;

export function talkToNpc(
  state: GameState,
  npc: Npc,
  catalog: GameCatalog,
  random: RandomSource,
): GameState {
  if (state.scene.type !== 'city' || isNpcBusy(state, npc)) return state;
  return { ...drawCard(state, npc.cardIds, catalog, random), lastNpcId: npc.id };
}
