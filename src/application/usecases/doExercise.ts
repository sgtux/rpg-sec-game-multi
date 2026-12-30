import type { GameCatalog } from '@/domain/entities/GameCatalog';
import type { GameState } from '@/domain/entities/GameState';
import { findCard } from '@/domain/services/deck';
import { checkExercise, consequencesOf, findExercise } from '@/domain/services/exercise';
import { resolveChoice } from './chooseOption';

/** Semanas entre o orçamento e a primeira cobrança, e entre uma cobrança e outra. */
const FIRST_CONSEQUENCE = 3;
const BETWEEN_CONSEQUENCES = 3;

/** Entrega o exercício aberto. Respostas incompletas ou acima do limite não alteram o estado. */
export function submitExercise(state: GameState, answers: number[], catalog: GameCatalog): GameState {
  const { scene } = state;
  if (scene.type !== 'exercise' || scene.report) return state;
  const exercise = findExercise(catalog, findCard(catalog, scene.cardId).choices[scene.choiceIndex].exercise!);
  const report = checkExercise(exercise, answers);
  if (!report) return state;
  const consequences = consequencesOf(exercise, answers).filter(
    (cardId) => !state.scheduled.some((entry) => entry.cardId === cardId),
  );
  return {
    ...state,
    scheduled: [
      ...state.scheduled,
      ...consequences.map((cardId, i) => ({ cardId, week: state.week + FIRST_CONSEQUENCE + i * BETWEEN_CONSEQUENCES })),
    ],
    scene: { ...scene, report },
  };
}

/** Depois da correção, segue para a consequência da escolha. */
export function closeExercise(state: GameState, catalog: GameCatalog): GameState {
  const { scene } = state;
  if (scene.type !== 'exercise' || !scene.report) return state;
  const card = findCard(catalog, scene.cardId);
  return resolveChoice(state, catalog, card, card.choices[scene.choiceIndex], scene.report.passed, null);
}
