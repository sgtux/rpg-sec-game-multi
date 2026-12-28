import { useEffect } from 'react';
import type { Choice } from '@/domain/entities/Card';
import type { GameState } from '@/domain/entities/GameState';
import type { SkillId } from '@/domain/entities/Skill';
import { findChoiceBlock, itemBonus } from '@/domain/services/choices';
import { findCard } from '@/domain/services/deck';
import { terminalActions } from '@/domain/services/terminal/session';
import { useCatalog } from '../CatalogContext';
import { RollingDie } from '../components/Die';
import { ComicPage } from '../comic/ComicPage';
import { PageHeader } from '../comic/PageHeader';
import { fallbackPanels } from '../comic/story';
import { useSceneFocus } from '../hooks/useSceneFocus';
import { choiceBlockLabel, SKILL_LABELS } from '../labels';

interface ChoiceButtonProps {
  choice: Choice;
  number: number;
  game: GameState;
  onClick: () => void;
}

function ChoiceButton({ choice, number, game, onClick }: ChoiceButtonProps) {
  const catalog = useCatalog();
  const { check, terminal } = choice;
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
            No terminal: {terminalActions(game, terminal, catalog)} ações com {SKILL_LABELS[terminal.skill]}{' '}
            {game.skills[terminal.skill] + itemBonus(game, terminal.skill, catalog)}
          </span>
        ) : check && (
          <span className="sub">
            Teste de {SKILL_LABELS[check.skill]}: d6 +{' '}
            {game.skills[check.skill] + itemBonus(game, check.skill, catalog)} contra {check.difficulty}
          </span>
        )}
      </span>
    </button>
  );
}

interface Props {
  game: GameState;
  cardId: string;
  rollingSkill: SkillId | null;
  onChoose: (index: number) => void;
}

export function CardScene({ game, cardId, rollingSkill, onChoose }: Props) {
  const catalog = useCatalog();
  const card = findCard(catalog, cardId);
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
              onClick={() => onChoose(i)}
            />
          ))}
        </div>
      )}
    </ComicPage>
  );
}
