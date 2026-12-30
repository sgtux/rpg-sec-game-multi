import { lazy, Suspense, useEffect, useState, type Ref } from 'react';
import type { CityConnection } from '@/application/ports/CityGateway';
import type { CrisisView } from '@/domain/entities/Crisis';
import type { GameState } from '@/domain/entities/GameState';
import type { SkillId } from '@/domain/entities/Skill';
import type { Npc, WorldMap } from '@/domain/entities/World';
import { RotateNotice } from '../components/RotateNotice';
import { useFeature } from '../features';
import type { LoggedLine } from '../hooks/useCity';
import { Stage } from '../scenes/Stage';
import type { WorldHandle } from '../world/WorldView';
import { ClassicLayout } from './ClassicLayout';
import { CrisisDialog } from './CrisisDialog';
import type { DialogId } from './layout';
import { NotebookDialog } from './NotebookDialog';
import { PlayfulLayout } from './PlayfulLayout';
import { SituationDialog } from './SituationDialog';

// O 3D é pesado: só é baixado quando o jogador entra na cidade.
const WorldView = lazy(() => import('../world/WorldView'));

interface Props {
  connection: CityConnection;
  game: GameState;
  map: WorldMap;
  npcs: Npc[];
  lines: LoggedLine[];
  crisis: CrisisView | null;
  rollingSkill: SkillId | null;
  worldRef: Ref<WorldHandle>;
  onGoToNpc: (npc: Npc, running: boolean) => void;
  onChoose: (index: number) => void;
  onProceed: () => void;
  onLeave: () => void;
}

export function CityScreen({
  connection, game, map, npcs, lines, crisis, rollingSkill, worldRef, onGoToNpc, onChoose, onProceed, onLeave,
}: Props) {
  const Layout = useFeature('layoutInfantil') ? PlayfulLayout : ClassicLayout;
  const [dialog, setDialog] = useState<DialogId | null>(null);
  const crisisPhase = crisis?.members.some(({ id }) => id === connection.selfId) ? crisis.phase : null;

  // Quem fechou a janela para andar é chamado de volta quando há algo para decidir ou ler.
  useEffect(() => {
    if (crisisPhase && crisisPhase !== 'lobby') setDialog('crisis');
  }, [crisisPhase]);

  return (
    <>
      {/* Trocar de arranjo recria a cena 3D no outro estilo; a posição vem do servidor. */}
      <Layout
        connection={connection}
        game={game}
        map={map}
        npcs={npcs}
        lines={lines}
        world={(
          <Suspense fallback={<div className="world loading">Carregando a cidade...</div>}>
            <WorldView ref={worldRef} connection={connection} map={map} npcs={npcs} game={game} />
          </Suspense>
        )}
        onGoToNpc={onGoToNpc}
        onOpen={setDialog}
        onLeave={onLeave}
      />
      {game.scene.type !== 'city' && (
        <SituationDialog sceneKey={`${game.week}-${game.scene.type}`}>
          <Stage
            connection={connection}
            game={game}
            rollingSkill={rollingSkill}
            onChoose={onChoose}
            onProceed={onProceed}
            onRestart={onLeave}
          />
        </SituationDialog>
      )}
      {dialog === 'notebook' && <NotebookDialog character={game} onClose={() => setDialog(null)} />}
      {dialog === 'crisis' && <CrisisDialog connection={connection} view={crisis} lines={lines} onClose={() => setDialog(null)} />}
      {/* A chave o reabre depois de cada janela, para continuar na frente. */}
      <RotateNotice key={`${game.week}-${game.scene.type}-${dialog}`} />
    </>
  );
}
