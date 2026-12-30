import type { Effects } from '@/domain/entities/Card';
import type { GameCatalog } from '@/domain/entities/GameCatalog';
import type { Change, GameState, Scene } from '@/domain/entities/GameState';
import { SKILL_IDS } from '@/domain/entities/Skill';
import { findPurchaseBlock } from '@/application/usecases/buy';
import { formatMoney } from '@/domain/services/money';
import { useCatalog } from '../CatalogContext';
import { ChangeChips } from '../components/ChangeChips';
import { useSceneFocus } from '../hooks/useSceneFocus';
import { changeLabel, purchaseBlockLabel } from '../labels';

const EFFECT_KINDS = ['energy', 'focus', 'reputation', 'moral'] as const;

function effectsLabel(effects: Effects, catalog: GameCatalog) {
  if (effects.item) return catalog.items[effects.item].description;
  const changes: Change[] = [
    ...EFFECT_KINDS.flatMap((kind) => (effects[kind] ? [{ kind, value: effects[kind] }] : [])),
    ...SKILL_IDS.flatMap((skill) => (effects.skills?.[skill] ? [{ kind: 'skill' as const, skill, value: effects.skills[skill] }] : [])),
  ];
  return changes.map((change) => changeLabel(change, catalog)).join(', ');
}

interface Props {
  game: GameState;
  scene: Extract<Scene, { type: 'shop' }>;
  onBuy: (productId: string) => void;
  onLeave: () => void;
}

export function ShopScene({ game, scene, onBuy, onLeave }: Props) {
  const catalog = useCatalog();
  const shop = catalog.shops[scene.shopId];
  const { lastPurchase } = scene;
  const titleRef = useSceneFocus<HTMLHeadingElement>();

  return (
    <article className="page sheet">
      <header className="page-head sheet-head">
        <h2 ref={titleRef} tabIndex={-1}>{shop.name}</h2>
        <span className="purse">Você tem <b>{formatMoney(game.credits)}</b></span>
      </header>
      <p className="speech shop-greeting">{shop.greeting}</p>
      <ul className="products">
        {shop.productIds.map((id) => {
          const product = catalog.products[id];
          const block = findPurchaseBlock(game, id, product);
          return (
            <li key={id}>
              <div>
                <b>{product.name}</b>
                <p>{product.description}</p>
                <small>{effectsLabel(product.effects, catalog)}</small>
              </div>
              <button className="btn" type="button" disabled={block !== null} onClick={() => onBuy(id)}>
                {block ? purchaseBlockLabel(block, product.price - game.credits) : formatMoney(product.price)}
                <span className="sr-only">: {product.name}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <div className="sheet-foot">
        <div role="status">
          {lastPurchase && (
            <>
              <p>Você levou: {catalog.products[lastPurchase.productId].name}</p>
              <ChangeChips changes={lastPurchase.changes} />
            </>
          )}
        </div>
        <button className="btn" type="button" onClick={onLeave}>Sair da loja</button>
      </div>
    </article>
  );
}
