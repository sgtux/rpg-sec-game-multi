import { useEffect, useState } from 'react';
import { suggestNpc } from '@/application/usecases/suggestNpc';
import type { IconName } from '@/domain/entities/Card';
import type { GameState } from '@/domain/entities/GameState';
import type { Npc } from '@/domain/entities/World';
import { MAX_METER } from '@/domain/rules';
import { roleTitle, xpProgress } from '@/domain/services/career';
import { formatMoney } from '@/domain/services/money';
import { useCatalog } from '../CatalogContext';
import { Diary } from '../components/Diary';
import { Icon } from '../components/Icon';
import { LayoutSwitch } from '../components/LayoutSwitch';
import { Mascot } from '../components/Mascot';
import { PanelDialog } from '../components/PanelDialog';
import { SidePanel } from '../components/SidePanel';
import { usePortraits } from '../hooks/usePortraits';
import { Chat } from './Chat';
import type { LayoutProps } from './layout';
import { Minimap } from './Minimap';
import { People } from './People';

/** O próximo passo, na voz do Bit, e um termo do glossário por semana. */
function Guide({ game, npcs, onGoToNpc }: { game: GameState; npcs: Npc[]; onGoToNpc: LayoutProps['onGoToNpc'] }) {
  const { glossary, lessons } = useCatalog();
  const [isOpen, setIsOpen] = useState(true);
  const suggestion = suggestNpc(game, npcs);
  const { term, meaning } = glossary[game.week % glossary.length];

  return (
    <section className="guide" aria-label="Guia">
      <button
        className="guide-face"
        type="button"
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Esconder as dicas do Bit' : 'Ver as dicas do Bit'}
        onClick={() => setIsOpen(!isOpen)}
      >
        <Mascot />
      </button>
      {isOpen && (
        <div className="guide-talk">
          {suggestion && (
            <>
              <p>
                {suggestion.reason === 'food'
                  ? <>Você está com pouca energia. Que tal um lanche com <b>{suggestion.npc.name}</b>?</>
                  : <>Vamos falar com <b>{suggestion.npc.name}</b>? Tem um desafio esperando por você.</>}
              </p>
              <button className="btn" type="button" onClick={() => onGoToNpc(suggestion.npc, false)}>Me leve até lá</button>
            </>
          )}
          <p className="fact"><b>Você sabia? {term}:</b> {meaning}</p>
          <p className="fact">Você já aprendeu {game.notebook.length} de {Object.keys(lessons).length} ideias.</p>
        </div>
      )}
    </section>
  );
}

function DockButton({ icon, label, badge, isPressed, onClick }: {
  icon: IconName;
  label: string;
  badge?: boolean;
  isPressed?: boolean;
  onClick: () => void;
}) {
  return (
    <button type="button" aria-pressed={isPressed} onClick={onClick}>
      <span className="dock-icon"><Icon name={icon} />{badge && <i aria-hidden="true" />}</span>
      {label}
      {badge && <span className="sr-only"> (mensagem nova)</span>}
    </button>
  );
}

/** Tela do visual infantil: a cidade ocupa tudo, com um guia e poucos botões grandes por cima. */
export function PlayfulLayout({ connection, game, map, npcs, lines, world, onGoToNpc, onOpen, onLeave }: LayoutProps) {
  const catalog = useCatalog();
  const portraits = usePortraits();
  const [panel, setPanel] = useState<'people' | 'me' | null>(null);
  const [chatOpen, setChatOpen] = useState(false);
  const self = connection.players().get(connection.selfId);
  const portrait = self && portraits[self.outfit];
  const { target, ratio } = xpProgress(game, catalog);
  // A chave só cresce; a quantidade de linhas guardadas tem limite.
  const spoken = lines.filter(({ speaker }) => speaker).at(-1)?.key ?? -1;
  const [seen, setSeen] = useState(spoken);

  useEffect(() => {
    if (chatOpen) setSeen(spoken);
  }, [chatOpen, spoken]);

  return (
    <div className="play">
      <main>{world}</main>
      <header>
        <button className="play-me" type="button" onClick={() => setPanel('me')} aria-label={`Ver personagem: ${game.playerName}`}>
          <span className="face">{portrait && <img src={portrait} alt="" />}</span>
          <span>
            <b>{game.playerName}</b>
            <small>{roleTitle(game, catalog)}</small>
            <span className="play-bar" role="img" aria-label={`Experiência ${game.xp} de ${target}`}>
              <i style={{ width: `${ratio * 100}%` }} />
            </span>
          </span>
        </button>
        <ul className="play-numbers">
          <li>Semana <b>{Math.min(game.week, game.maxWeeks)}</b> de {game.maxWeeks}</li>
          <li className="coins"><b>{formatMoney(game.credits)}</b></li>
          <li className="power">
            Energia
            <span className="play-bar" role="img" aria-label={`${game.energy} de ${MAX_METER}`}>
              <i style={{ width: `${(game.energy / MAX_METER) * 100}%` }} />
            </span>
          </li>
        </ul>
        <div className="play-options">
          <LayoutSwitch />
          <button className="btn" type="button" onClick={onLeave}>Sair</button>
        </div>
      </header>
      <Guide game={game} npcs={npcs} onGoToNpc={onGoToNpc} />
      {chatOpen && <Chat lines={lines} onSay={(text) => connection.say(text)} />}
      <nav className="dock" aria-label="Menu">
        <DockButton icon="search" label="Quem visitar" onClick={() => setPanel('people')} />
        <DockButton icon="book" label="Caderno" onClick={() => onOpen('notebook')} />
        <DockButton icon="siren" label="Crise em grupo" onClick={() => onOpen('crisis')} />
        <DockButton
          icon="chat"
          label="Conversa"
          badge={!chatOpen && spoken > seen}
          isPressed={chatOpen}
          onClick={() => setChatOpen(!chatOpen)}
        />
      </nav>
      {panel === 'people' && (
        <PanelDialog title="Quem visitar" onClose={() => setPanel(null)}>
          <Minimap connection={connection} map={map} npcs={npcs} />
          <People
            game={game}
            npcs={npcs}
            places={map.places}
            onGo={(npc, running) => {
              setPanel(null);
              onGoToNpc(npc, running);
            }}
          />
        </PanelDialog>
      )}
      {panel === 'me' && (
        <PanelDialog title="Meu personagem" onClose={() => setPanel(null)}>
          <SidePanel character={game} portrait={portrait} />
          <Diary entries={game.log} />
        </PanelDialog>
      )}
    </div>
  );
}
