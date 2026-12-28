import { lazy, Suspense, useState, type Ref } from 'react';
import type { CityConnection } from '@/application/ports/CityGateway';
import type { GameState } from '@/domain/entities/GameState';
import type { SkillId } from '@/domain/entities/Skill';
import type { Npc, WorldMap } from '@/domain/entities/World';
import { formatMoney } from '@/domain/services/money';
import { Diary } from '../components/Diary';
import { SidePanel } from '../components/SidePanel';
import type { LoggedLine } from '../hooks/useCity';
import { Stage } from '../scenes/Stage';
import type { WorldHandle } from '../world/WorldView';
import { Chat } from './Chat';
import { Minimap } from './Minimap';
import { People } from './People';
import { SituationDialog } from './SituationDialog';

// O 3D é pesado: só é baixado quando o jogador entra na cidade.
const WorldView = lazy(() => import('../world/WorldView'));

interface Props {
  connection: CityConnection;
  game: GameState;
  map: WorldMap;
  npcs: Npc[];
  lines: LoggedLine[];
  rollingSkill: SkillId | null;
  worldRef: Ref<WorldHandle>;
  onGoToNpc: (npc: Npc, running: boolean) => void;
  onChoose: (index: number) => void;
  onProceed: () => void;
  onLeave: () => void;
}

export function CityScreen({
  connection, game, map, npcs, lines, rollingSkill, worldRef, onGoToNpc, onChoose, onProceed, onLeave,
}: Props) {
  const [panelOpen, setPanelOpen] = useState(false);

  return (
    <div className="city">
      <header className="city-bar">
        <span className="brand"><i /><span>Código Cinza</span></span>
        <span className="wk">Semana <b>{Math.min(game.week, game.maxWeeks)}</b> de {game.maxWeeks}</span>
        <span className="money">{formatMoney(game.credits)}</span>
        <button
          className="btn ghost panel-toggle"
          type="button"
          aria-expanded={panelOpen}
          onClick={() => setPanelOpen(!panelOpen)}
        >
          {panelOpen ? 'Ver a cidade' : 'Personagem'}
        </button>
        <button className="btn ghost" type="button" onClick={onLeave}>Sair</button>
      </header>
      <main className="city-main">
        <Suspense fallback={<div className="world loading">Carregando a cidade...</div>}>
          <WorldView ref={worldRef} connection={connection} map={map} npcs={npcs} game={game} />
        </Suspense>
        <p className="controls">
          <b>WASD</b>, setas ou clique para andar. <b>Espaço</b> ou dois cliques para correr. <b>E</b> para falar.
        </p>
      </main>
      <Chat lines={lines} onSay={(text) => connection.say(text)} />
      <div className={`city-panel ${panelOpen ? 'open' : ''}`}>
        <Minimap connection={connection} map={map} npcs={npcs} />
        <People
          game={game}
          npcs={npcs}
          places={map.places}
          onGo={(npc, running) => {
            setPanelOpen(false);
            onGoToNpc(npc, running);
          }}
        />
        <SidePanel character={game} />
        <Diary entries={game.log} />
      </div>
      {game.scene.type !== 'city' && (
        <SituationDialog sceneKey={`${game.week}-${game.scene.type}`}>
          <Stage
            game={game}
            rollingSkill={rollingSkill}
            onChoose={onChoose}
            onCommand={(line) => connection.runCommand(line)}
            onProceed={onProceed}
            onRestart={onLeave}
          />
        </SituationDialog>
      )}
    </div>
  );
}
