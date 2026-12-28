import type { GameState } from '@/domain/entities/GameState';
import { roleTitle } from '@/domain/services/career';
import { useCatalog } from '../CatalogContext';

interface Props {
  savedGame: GameState;
  onContinue: () => void;
  onNewGame: () => void;
}

export function ResumeMenu({ savedGame, onContinue, onNewGame }: Props) {
  const week = Math.min(savedGame.week, savedGame.maxWeeks);
  return (
    <div className="form">
      <div className="saved">
        <span className="l">Jogo em andamento</span>
        <b>{savedGame.playerName}</b>
        <span>{roleTitle(savedGame, useCatalog())} · semana {week} de {savedGame.maxWeeks}</span>
      </div>
      <button className="btn" type="button" autoFocus onClick={onContinue}>Continuar de onde parou</button>
      <button className="btn ghost" type="button" onClick={onNewGame}>Novo jogo</button>
    </div>
  );
}
