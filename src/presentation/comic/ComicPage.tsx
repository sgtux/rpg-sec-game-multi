import type { ReactNode } from 'react';
import type { ComicPanel } from '@/domain/entities/Comic';
import { useFeature } from '../features';
import { CartoonBack, CartoonBust, CartoonDuel } from './CartoonCharacter';
import { Bust, Duel, EyesCloseUp, HeroBack } from './Character';
import { INK, PALETTES, type Palette } from './palette';
import { Prop } from './Prop';
import { Rain, Scenery, SpeedLines } from './Scenery';
import { splitStory } from './story';

function CartoonSubject({ panel, palette }: { panel: ComicPanel; palette: Palette }) {
  switch (panel.shot) {
    case 'bust':
    case 'eyes':
      return <CartoonBust who={panel.who} mood={panel.mood} />;
    case 'back':
      return <CartoonBack />;
    case 'duel':
      return <CartoonDuel />;
    case 'object':
      return <Prop object={panel.object} palette={palette} />;
  }
}

function Subject({ panel, palette }: { panel: ComicPanel; palette: Palette }) {
  if (useFeature('layoutInfantil')) return <CartoonSubject panel={panel} palette={palette} />;
  switch (panel.shot) {
    case 'bust':
      return <Bust who={panel.who} mood={panel.mood} palette={palette} />;
    case 'eyes':
      return <EyesCloseUp who={panel.who} mood={panel.mood} palette={palette} />;
    case 'back':
      return <HeroBack palette={palette} />;
    case 'duel':
      return <Duel palette={palette} />;
    case 'object':
      return <Prop object={panel.object} palette={palette} />;
  }
}

function Artwork({ panel }: { panel: ComicPanel }) {
  const palette = PALETTES[panel.tone];
  return (
    <div className="frame">
      <svg viewBox="0 0 240 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <Scenery set={panel.set ?? 'void'} palette={palette} />
        {panel.shot === 'object' && <rect width="240" height="240" fill={INK} opacity=".45" />}
        {panel.fx === 'speed' && panel.shot !== 'eyes' && <SpeedLines color={palette.light} />}
        <Subject panel={panel} palette={palette} />
        {panel.fx === 'speed' && panel.shot === 'eyes' && <SpeedLines color={INK} />}
        {panel.fx === 'rain' && <Rain color={palette.light} />}
      </svg>
      {panel.sfx && <span className="sfx" style={{ color: palette.glow }} aria-hidden="true">{panel.sfx}</span>}
    </div>
  );
}

function Lettering({ panel, story }: { panel: ComicPanel; story?: string }) {
  return (
    <div className="lettering">
      {story && <p className="caption story">{story}</p>}
      {panel.caption && <p className="caption">{panel.caption}</p>}
      {panel.speech && <p className="speech">{panel.speech}</p>}
      {panel.thought && <p className="thought">{panel.thought}</p>}
    </div>
  );
}

interface Props {
  header: ReactNode;
  panels: ComicPanel[];
  /** Narração distribuída pelos quadros iniciais. */
  story: string;
  /** Conteúdo interativo desenhado dentro do último quadro. */
  children: ReactNode;
  /** Texto abaixo dos quadros. */
  footer?: ReactNode;
}

/** Página de quadrinhos: os quadros iniciais contam a história e o último espera o jogador. */
export function ComicPage({ header, panels, story, children, footer }: Props) {
  const opening = panels.slice(0, -1);
  const finale = panels[panels.length - 1];
  const narration = opening.length > 1 ? splitStory(story) : [story];
  return (
    <article className="page">
      <header className="page-head">{header}</header>
      <div className={`opening of-${opening.length}`}>
        {opening.map((panel, i) => (
          <div key={i} className="panel">
            <Artwork panel={panel} />
            <Lettering panel={panel} story={narration[i]} />
          </div>
        ))}
      </div>
      <div className="panel finale">
        <Artwork panel={finale} />
        <Lettering panel={finale} />
        <div className="finale-body">{children}</div>
      </div>
      {footer}
    </article>
  );
}
