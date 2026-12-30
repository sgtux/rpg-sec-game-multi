import type { CityConnection } from '@/application/ports/CityGateway';
import type { GameState } from '@/domain/entities/GameState';
import type { SkillId } from '@/domain/entities/Skill';
import { findCard } from '@/domain/services/deck';
import { findExercise } from '@/domain/services/exercise';
import { useCatalog } from '../CatalogContext';
import { CardScene } from './CardScene';
import { EndScene } from './EndScene';
import { ExerciseScene } from './ExerciseScene';
import { PromotionScene } from './PromotionScene';
import { ResultScene } from './ResultScene';
import { ReviewScene } from './ReviewScene';
import { ShopScene } from './ShopScene';
import { TerminalScene } from './TerminalScene';

interface Props {
  connection: CityConnection;
  game: GameState;
  rollingSkill: SkillId | null;
  onChoose: (index: number) => void;
  onProceed: () => void;
  onRestart: () => void;
}

export function Stage({ connection, game, rollingSkill, onChoose, onProceed, onRestart }: Props) {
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
          prepared={scene.prepared ?? false}
          rollingSkill={rollingSkill}
          onChoose={onChoose}
          onPrepare={() => connection.prepare()}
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
          onRun={(line) => connection.runCommand(line)}
          onFinish={onProceed}
        />
      );
    }
    case 'exercise': {
      const choice = findCard(catalog, scene.cardId).choices[scene.choiceIndex];
      return (
        <ExerciseScene
          key={game.week}
          title={choice.text}
          exercise={findExercise(catalog, choice.exercise!)}
          report={scene.report}
          onSubmit={(answers) => connection.submitExercise(answers)}
          onFinish={onProceed}
        />
      );
    }
    case 'shop':
      return <ShopScene game={game} scene={scene} onBuy={(id) => connection.buy(id)} onLeave={onProceed} />;
    case 'review':
      return <ReviewScene scene={scene} onAnswer={(index) => connection.choose(index)} onNext={onProceed} />;
    case 'result':
      return <ResultScene result={scene.result} onNext={onProceed} />;
    case 'promotion':
      return <PromotionScene game={game} onContinue={onProceed} />;
    case 'end':
      return <EndScene game={game} reason={scene.reason} onRestart={onRestart} />;
  }
}
