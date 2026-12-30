import type { GameCatalog } from '../entities/GameCatalog';
import type { Character, GameState } from '../entities/GameState';
import { REVIEW_DELAY, REVIEW_INTERVAL } from '../rules';

/** Anota a lição da carta, se ainda não estiver no caderno. */
export function learn<T extends Character>(state: T, cardId: string, catalog: GameCatalog): T {
  if (!catalog.lessons[cardId] || state.notebook.some((entry) => entry.cardId === cardId)) return state;
  return { ...state, notebook: [...state.notebook, { cardId, week: state.week, reviewed: false }] };
}

/** De tempos em tempos, abre uma pergunta sobre a lição mais antiga ainda não revisada. */
export function drawReview(state: Character): GameState | null {
  if (state.week % REVIEW_INTERVAL) return null;
  const pending = state.notebook.filter(({ reviewed, week }) => !reviewed && week <= state.week - REVIEW_DELAY);
  if (!pending.length) return null;
  // Quem errou volta mais tarde, sem travar as outras lições.
  const { cardId } = pending[(state.week / REVIEW_INTERVAL) % Math.min(3, pending.length)];
  const shift = state.week % 3;
  const order = [0, 1, 2].map((i) => (i + shift) % 3);
  return { ...state, scene: { type: 'review', cardId, order, answer: null } };
}
