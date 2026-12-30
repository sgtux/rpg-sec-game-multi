import type { GameCatalog } from '@/domain/entities/GameCatalog';
import type { GameState } from '@/domain/entities/GameState';
import { findCard } from '@/domain/services/deck';
import { findTask, runLine } from '@/domain/services/terminal/session';
import { resolveChoice } from './chooseOption';

/** Interpreta uma linha digitada no terminal aberto. */
export function runTerminalLine(state: GameState, line: string, catalog: GameCatalog): GameState {
  const { scene } = state;
  if (scene.type !== 'terminal') return state;
  const { terminal } = findCard(catalog, scene.cardId).choices[scene.choiceIndex];
  const session = runLine(findTask(catalog, terminal!.task), scene.session, line);
  return session === scene.session ? state : { ...state, scene: { ...scene, session } };
}

/** Depois que a tarefa terminou, bem ou mal, segue para a consequência. */
export function closeTerminal(state: GameState, catalog: GameCatalog): GameState {
  const { scene } = state;
  if (scene.type !== 'terminal' || !scene.session.outcome) return state;
  const card = findCard(catalog, scene.cardId);
  return resolveChoice(state, catalog, card, card.choices[scene.choiceIndex], scene.session.outcome === 'success', null);
}
