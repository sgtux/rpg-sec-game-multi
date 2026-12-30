import type { GameCatalog } from '@/domain/entities/GameCatalog';
import type { GameState } from '@/domain/entities/GameState';
import type { Npc } from '@/domain/entities/World';
import { drawCard } from '@/domain/services/deck';
import type { RandomSource } from '@/domain/services/random';

/** `busy`: atendido na última semana, só fala de novo depois de outro. `locked`: o cargo ainda não basta. */
export type NpcStatus = 'free' | 'busy' | 'locked';

export function npcStatus(state: GameState, npc: Npc): NpcStatus {
  if (npc.access && state.level < npc.access.minLevel) return 'locked';
  return state.lastNpcId === npc.id ? 'busy' : 'free';
}

/** O que o NPC diz quando não pode atender, ou null se puder. */
export function refusalOf(state: GameState, npc: Npc): string | null {
  const status = npcStatus(state, npc);
  if (status === 'locked') return npc.access!.refusal;
  return status === 'busy' ? npc.busyLine : null;
}

export function talkToNpc(
  state: GameState,
  npc: Npc,
  catalog: GameCatalog,
  random: RandomSource,
): GameState {
  if (state.scene.type !== 'city' || npcStatus(state, npc) !== 'free') return state;
  if (npc.shopId) return { ...state, scene: { type: 'shop', shopId: npc.shopId, lastPurchase: null } };
  return { ...drawCard(state, npc.cardIds, catalog, random), lastNpcId: npc.id };
}
