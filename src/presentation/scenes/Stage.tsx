import type { GameState } from '@/domain/entities/GameState';
import type { SkillId } from '@/domain/entities/Skill';
import { findCard } from '@/domain/services/deck';
import { useCatalog } from '../CatalogContext';
import { CardScene } from './CardScene';
import { EndScene } from './EndScene';
import { PromotionScene } from './PromotionScene';
import { ResultScene } from './ResultScene';
import { TerminalScene } from './TerminalScene';

interface Props {
  game: GameState;
  rollingSkill: SkillId | null;
  onChoose: (index: number) => void;
  onCommand: (line: string) => void;
  /** Fecha um terminal encerrado, um resultado ou uma promoção. */
  onProceed: () => void;
  onRestart: () => void;
}

export function Stage({ game, rollingSkill, onChoose, onCommand, onProceed, onRestart }: Props) {
  const catalog = useCatalog();
  const { scene } = game;
  switch (scene.type) {
    case 'city':
      return null;
    case 'card':
      // A chave remonta a cena a cada semana, reiniciando foco e animação.
      return (
        <CardScene
          key={game.week}
          game={game}
          cardId={scene.cardId}
          rollingSkill={rollingSkill}
          onChoose={onChoose}
        />
      );
    case 'terminal': {
      const choice = findCard(catalog, scene.cardId).choices[scene.choiceIndex];
      return (
        <TerminalScene
          key={game.week}
          title={choice.text}
          check={choice.terminal!}
          session={scene.session}
          onRun={onCommand}
          onFinish={onProceed}
        />
      );
    }
    case 'result':
      return <ResultScene result={scene.result} onNext={onProceed} />;
    case 'promotion':
      return <PromotionScene game={game} onContinue={onProceed} />;
    case 'end':
      return <EndScene game={game} reason={scene.reason} onRestart={onRestart} />;
  }
}
