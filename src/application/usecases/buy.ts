import type { Product } from '@/domain/entities/Shop';
import type { GameCatalog } from '@/domain/entities/GameCatalog';
import type { GameState } from '@/domain/entities/GameState';
import { applyEffects } from '@/domain/services/effects';
import { addLog } from '@/domain/services/log';
import { formatMoney } from '@/domain/services/money';

export type PurchaseBlock = 'owned' | 'bought' | 'credits';

/** Motivo para não vender, ou null. Equipamento é único; o resto sai uma vez por semana. */
export function findPurchaseBlock(state: GameState, productId: string, { price, effects }: Product): PurchaseBlock | null {
  if (effects.item && state.items.includes(effects.item)) return 'owned';
  if (state.bought.includes(productId)) return 'bought';
  return state.credits < price ? 'credits' : null;
}

export function buy(state: GameState, productId: string, catalog: GameCatalog): GameState {
  const { scene } = state;
  if (scene.type !== 'shop' || !catalog.shops[scene.shopId].productIds.includes(productId)) return state;
  const product = catalog.products[productId];
  if (findPurchaseBlock(state, productId, product)) return state;
  const paid = { ...state, credits: state.credits - product.price, bought: [...state.bought, productId] };
  const { state: next, changes } = applyEffects(paid, product.effects);
  return addLog(
    { ...next, scene: { ...scene, lastPurchase: { productId, changes } } },
    `${product.name}: −${formatMoney(product.price)}`,
  );
}
