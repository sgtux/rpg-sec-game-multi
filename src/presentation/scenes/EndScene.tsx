import type { EndReason } from '@/domain/entities/Career';
import type { GameState } from '@/domain/entities/GameState';
import { endingFor, roleTitle } from '@/domain/services/career';
import { formatMoney } from '@/domain/services/money';
import { useCatalog } from '../CatalogContext';
import { ComicPage } from '../comic/ComicPage';
import { PageHeader } from '../comic/PageHeader';
import { MoralSparkline } from '../components/MoralSparkline';
import { Stat } from '../components/Stat';
import { useSceneFocus } from '../hooks/useSceneFocus';

interface Props {
  game: GameState;
  reason: EndReason;
  onRestart: () => void;
}

export function EndScene({ game, reason, onRestart }: Props) {
  const catalog = useCatalog();
  const ending = endingFor(reason, game.moral, catalog);
  const titleRef = useSceneFocus<HTMLHeadingElement>();

  return (
    <ComicPage
      header={<PageHeader tag="Fim da carreira" week={game.week - 1} title={ending.title} titleRef={titleRef} />}
      panels={ending.comic}
      story={ending.text}
    >
      {reason !== 'arrested' && game.heat >= 6 && (
        <p className="caption">A polícia ainda mantém o seu nome numa pasta.</p>
      )}
      <p className="caption">
        Último cargo: {roleTitle(game, catalog)}. Conceitos aprendidos: {game.notebook.length} de {Object.keys(catalog.lessons).length}.
      </p>
      <div className="stats">
        <Stat label="dinheiro"><span className="money">{formatMoney(game.credits)}</span></Stat>
        <Stat label="reputação">{game.reputation}/10</Stat>
        <Stat label="procurado">{game.heat}/10</Stat>
        <Stat label="éticas / sombrias">{game.ethicalChoices} / {game.shadyChoices}</Stat>
      </div>
      <MoralSparkline history={game.moralHistory} />
      <button className="btn" type="button" onClick={onRestart}>Jogar de novo</button>
    </ComicPage>
  );
}
