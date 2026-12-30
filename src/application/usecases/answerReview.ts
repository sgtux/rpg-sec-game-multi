import type { GameState } from '@/domain/entities/GameState';

/** Responde à revisão. Quem erra vê a explicação e encontra a pergunta de novo mais tarde. */
export function answerReview(state: GameState, index: number): GameState {
  const { scene } = state;
  if (scene.type !== 'review' || scene.answer !== null || scene.order[index] === undefined) return state;
  const isRight = scene.order[index] === 0;
  return {
    ...state,
    xp: state.xp + (isRight ? 1 : 0),
    notebook: state.notebook.map((entry) =>
      entry.cardId === scene.cardId && isRight ? { ...entry, reviewed: true } : entry),
    scene: { ...scene, answer: index },
  };
}
