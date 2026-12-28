import type { GameState } from '@/domain/entities/GameState';
import { currentLevel, roleTitle } from '@/domain/services/career';
import { formatMoney } from '@/domain/services/money';
import { useCatalog } from '../CatalogContext';
import { ComicPage } from '../comic/ComicPage';
import { PageHeader } from '../comic/PageHeader';
import { promotionPanels } from '../comic/reactionPanels';
import { Stat } from '../components/Stat';
import { useSceneFocus } from '../hooks/useSceneFocus';

export function PromotionScene({ game, onContinue }: { game: GameState; onContinue: () => void }) {
  const catalog = useCatalog();
  const level = currentLevel(game, catalog);
  const continueRef = useSceneFocus<HTMLButtonElement>();

  return (
    <ComicPage
      header={<PageHeader tag="Promoção" week={game.week} title={roleTitle(game, catalog)} />}
      panels={promotionPanels()}
      story={level.promotionText}
    >
      <div className="stats">
        <Stat label="nível">{game.level}</Stat>
        <Stat label="por semana"><span className="money">{formatMoney(level.salary)}</span></Stat>
      </div>
      <button ref={continueRef} className="btn" type="button" onClick={onContinue}>Continuar</button>
    </ComicPage>
  );
}
