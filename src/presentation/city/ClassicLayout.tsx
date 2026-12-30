import { useState } from 'react';
import { formatMoney } from '@/domain/services/money';
import { Diary } from '../components/Diary';
import { LayoutSwitch } from '../components/LayoutSwitch';
import { SidePanel } from '../components/SidePanel';
import { Chat } from './Chat';
import type { LayoutProps } from './layout';
import { Minimap } from './Minimap';
import { People } from './People';

/** Tela do visual realista: a cidade com o painel do personagem ao lado e a conversa embaixo. */
export function ClassicLayout({ connection, game, map, npcs, lines, world, onGoToNpc, onOpen, onLeave }: LayoutProps) {
  const [panelOpen, setPanelOpen] = useState(false);

  return (
    <div className="city">
      <header className="city-bar">
        <span className="brand"><i /><span>Código Cinza</span></span>
        <span className="wk">Semana <b>{Math.min(game.week, game.maxWeeks)}</b> de {game.maxWeeks}</span>
        <span className="money">{formatMoney(game.credits)}</span>
        <span className="wk energy">Energia <b>{game.energy}</b></span>
        <button className="btn ghost" type="button" onClick={() => onOpen('notebook')}>Caderno</button>
        <button className="btn ghost" type="button" onClick={() => onOpen('crisis')}>Crise em grupo</button>
        <LayoutSwitch />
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
        {world}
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
    </div>
  );
}
