import { useEffect } from 'react';
import { canPrepare } from '@/application/usecases/prepare';
import type { Choice } from '@/domain/entities/Card';
import type { GameState } from '@/domain/entities/GameState';
import type { SkillId } from '@/domain/entities/Skill';
import { PREPARE_BONUS, PREPARE_COST } from '@/domain/rules';
import { findChoiceBlock, itemBonus, testExtras } from '@/domain/services/choices';
import { findCard } from '@/domain/services/deck';
import { findExercise } from '@/domain/services/exercise';
import { terminalActions } from '@/domain/services/terminal/session';
import { useCatalog } from '../CatalogContext';
import { RollingDie } from '../components/Die';
import { ComicPage } from '../comic/ComicPage';
import { PageHeader } from '../comic/PageHeader';
import { fallbackPanels } from '../comic/story';
import { useSceneFocus } from '../hooks/useSceneFocus';
import { choiceBlockLabel, EXERCISE_LABELS, SKILL_LABELS } from '../labels';

interface ChoiceButtonProps {
  choice: Choice;
  number: number;
  game: GameState;
  prepared: boolean;
  onClick: () => void;
}

function ChoiceButton({ choice, number, game, prepared, onClick }: ChoiceButtonProps) {
  const catalog = useCatalog();
  const { check, terminal, exercise } = choice;
  const extras = testExtras(game, prepared);
  const block = findChoiceBlock(game, choice);

  return (
    <button className="choice" type="button" disabled={block !== null} onClick={onClick}>
      <span className="n">{number}</span>
      <span>
        <span className="t">{choice.text}</span>
        {block ? (
          <span className="sub">{choiceBlockLabel(block, catalog)}</span>
        ) : terminal ? (
          <span className="sub">
            No terminal: {terminalActions(game, terminal, catalog, prepared)} ações com {SKILL_LABELS[terminal.skill]}{' '}
            {game.skills[terminal.skill] + itemBonus(game, terminal.skill, catalog)}
          </span>
        ) : exercise ? (
          <span className="sub">{EXERCISE_LABELS[findExercise(catalog, exercise).kind]}</span>
        ) : check && (
          <span className="sub">
            Teste de {SKILL_LABELS[check.skill]}: d6 +{' '}
            {game.skills[check.skill] + itemBonus(game, check.skill, catalog)}
            {extras.map(({ label, value }) => ` ${value > 0 ? '+' : '−'} ${label} ${Math.abs(value)}`)} contra {check.difficulty}
          </span>
        )}
      </span>
    </button>
  );
}

interface Props {
  game: GameState;
  cardId: string;
  prepared: boolean;
  rollingSkill: SkillId | null;
  onChoose: (index: number) => void;
  onPrepare: () => void;
}

export function CardScene({ game, cardId, prepared, rollingSkill, onChoose, onPrepare }: Props) {
  const catalog = useCatalog();
  const card = findCard(catalog, cardId);
  const hasTest = card.choices.some(({ check, terminal }) => check || terminal);
  const titleRef = useSceneFocus<HTMLHeadingElement>();

  // Atalhos numéricos. Opções inexistentes ou bloqueadas são recusadas pelo caso de uso.
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (/^[1-9]$/.test(event.key)) onChoose(Number(event.key) - 1);
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [onChoose]);

  return (
    <ComicPage
      header={<PageHeader tag={card.tag} week={game.week} title={card.title} titleRef={titleRef} />}
      panels={catalog.comics[card.id] ?? fallbackPanels(card.icon)}
      story={card.text}
    >
      {rollingSkill ? (
        <div className="rolling">
          <RollingDie />
          <span>Teste de {SKILL_LABELS[rollingSkill]}...</span>
        </div>
      ) : (
        <div className="choices" role="group" aria-label="O que você faz?">
          {card.choices.map((choice, i) => (
            <ChoiceButton
              key={i}
              choice={choice}
              number={i + 1}
              game={game}
              prepared={prepared}
              onClick={() => onChoose(i)}
            />
          ))}
          {hasTest && (
            <button className="btn prepare" type="button" disabled={!canPrepare(game)} onClick={onPrepare}>
              {prepared
                ? 'Você se preparou'
                : `Preparar-se antes: +${PREPARE_BONUS} no teste, −${PREPARE_COST} de energia (você tem ${game.energy})`}
            </button>
          )}
        </div>
      )}
    </ComicPage>
  );
}
