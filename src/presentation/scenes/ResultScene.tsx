import type { ChoiceResult, Roll } from '@/domain/entities/GameState';
import { ChangeChips } from '../components/ChangeChips';
import { Die } from '../components/Die';
import { ComicPage } from '../comic/ComicPage';
import { reactionPanels } from '../comic/reactionPanels';
import { useSceneFocus } from '../hooks/useSceneFocus';
import { SKILL_LABELS } from '../labels';

function Verdict({ roll, succeeded }: { roll: Roll; succeeded: boolean }) {
  return (
    <div className="verdict">
      <Die value={roll.die} />
      <div>
        <h2>{succeeded ? 'Sucesso' : 'Falhou'}</h2>
        <p className="calc">
          d6 {roll.die} + {SKILL_LABELS[roll.skill]} {roll.skillValue}
          {roll.itemBonus ? ` + item ${roll.itemBonus}` : ''} = {roll.total} contra {roll.difficulty}
        </p>
      </div>
    </div>
  );
}

function plainTitle({ usedTerminal, succeeded }: ChoiceResult) {
  if (!usedTerminal) return 'Feito';
  return succeeded ? 'Sucesso' : 'Falhou';
}

export function ResultScene({ result, onNext }: { result: ChoiceResult; onNext: () => void }) {
  const nextRef = useSceneFocus<HTMLButtonElement>();

  return (
    <ComicPage
      header={result.roll ? <Verdict roll={result.roll} succeeded={result.succeeded} /> : <h2>{plainTitle(result)}</h2>}
      panels={reactionPanels(result)}
      story={`Você escolheu: ${result.choiceText}`}
    >
      <p className="caption story">{result.text}</p>
      <ChangeChips changes={result.changes} />
      <button ref={nextRef} className="btn" type="button" onClick={onNext}>Voltar para a cidade</button>
    </ComicPage>
  );
}
