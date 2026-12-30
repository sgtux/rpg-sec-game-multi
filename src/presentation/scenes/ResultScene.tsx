import type { ChoiceResult, Roll } from '@/domain/entities/GameState';
import { useCatalog } from '../CatalogContext';
import { findCard } from '@/domain/services/deck';
import { ChangeChips } from '../components/ChangeChips';
import { Die } from '../components/Die';
import { LessonBlock } from '../components/LessonBlock';
import { ComicPage } from '../comic/ComicPage';
import { reactionPanels } from '../comic/reactionPanels';
import { useSceneFocus } from '../hooks/useSceneFocus';
import { Stars } from '../components/Stars';
import { useFeature } from '../features';
import { SKILL_LABELS } from '../labels';

const verdictTitle = (succeeded: boolean, isPlayful: boolean) =>
  isPlayful ? (succeeded ? 'Muito bem!' : 'Quase lá!') : succeeded ? 'Sucesso' : 'Falhou';

function Verdict({ roll, title }: { roll: Roll; title: string }) {
  return (
    <div className="verdict">
      <Die value={roll.die} />
      <div>
        <h2>{title}</h2>
        <p className="calc">
          d6 {roll.die} + {SKILL_LABELS[roll.skill]} {roll.skillValue}
          {roll.itemBonus ? ` + item ${roll.itemBonus}` : ''}
          {roll.extras?.map(({ label, value }) => ` ${value > 0 ? '+' : '−'} ${label} ${Math.abs(value)}`)} = {roll.total} contra {roll.difficulty}
        </p>
      </div>
    </div>
  );
}

export function ResultScene({ result, onNext }: { result: ChoiceResult; onNext: () => void }) {
  const nextRef = useSceneFocus<HTMLButtonElement>();
  const catalog = useCatalog();
  const lesson = catalog.lessons[result.cardId];
  const isPlayful = useFeature('layoutInfantil');
  const title = verdictTitle(result.succeeded, isPlayful);
  const followed = lesson?.best.some((index) => findCard(catalog, result.cardId).choices[index].text === result.choiceText);
  const next = <button ref={nextRef} className="btn" type="button" onClick={onNext}>Voltar para a cidade</button>;

  return (
    <ComicPage
      header={(
        <>
          {result.roll ? <Verdict roll={result.roll} title={title} /> : <h2>{result.usedTerminal ? title : 'Feito'}</h2>}
          {isPlayful && lesson && <Stars followed={followed} succeeded={result.succeeded} />}
        </>
      )}
      panels={reactionPanels(result)}
      story={`Você escolheu: ${result.choiceText}`}
      footer={lesson && (
        <section className="takeaway" aria-label="O que aprender aqui">
          <h3>O que aprender aqui: {lesson.concept}</h3>
          <LessonBlock cardId={result.cardId} lesson={lesson} chosen={result.choiceText} />
          {next}
        </section>
      )}
    >
      <p className="caption story">{result.text}</p>
      <ChangeChips changes={result.changes} />
      {!lesson && next}
    </ComicPage>
  );
}
