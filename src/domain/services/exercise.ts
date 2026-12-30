import type {
  BriefingExercise, BudgetExercise, CapacityExercise, Exercise, ExerciseReport, RiskExercise,
} from '../entities/Exercise';
import type { GameCatalog } from '../entities/GameCatalog';
import { checkCapacity } from './capacity';

export function findExercise(catalog: GameCatalog, id: string): Exercise {
  const exercise = catalog.exercises[id];
  if (!exercise) throw new Error(`Exercício desconhecido: ${id}`);
  return exercise;
}

export const budgetCost = ({ investments }: BudgetExercise, chosen: number[]) =>
  chosen.reduce((sum, index) => sum + (investments[index]?.cost ?? 0), 0);

const uncoveredThreats = ({ threats }: BudgetExercise, chosen: number[]) =>
  threats.filter(({ coveredBy }) => !coveredBy.some((index) => chosen.includes(index)));

function checkBudget(exercise: BudgetExercise, chosen: number[]): ExerciseReport | null {
  const { investments, limit, threats, tolerated } = exercise;
  if (new Set(chosen).size !== chosen.length || chosen.some((index) => !investments[index])) return null;
  if (budgetCost(exercise, chosen) > limit) return null;
  const uncovered = uncoveredThreats(exercise, chosen);
  return {
    passed: uncovered.length <= tolerated,
    lines: threats.map((threat) => {
      const ok = !uncovered.includes(threat);
      return { ok, text: `${threat.name}: ${ok ? threat.covered : threat.uncovered}` };
    }),
  };
}

function checkRisks({ risks, needed }: RiskExercise, answers: number[]): ExerciseReport | null {
  if (answers.length !== risks.length * 3) return null;
  let points = 0;
  const lines = risks.map((risk, i) => {
    const [likelihood, impact, treatment] = answers.slice(i * 3, i * 3 + 3);
    const rated = likelihood === risk.likelihood && impact === risk.impact;
    const treated = risk.treatments.includes(treatment);
    points += Number(rated) + Number(treated);
    return { ok: rated && treated, text: `${risk.text} ${risk.why}` };
  });
  return { passed: points >= needed, lines };
}

function checkBriefing({ questions, needed }: BriefingExercise, answers: number[]): ExerciseReport | null {
  const picked = questions.map(({ options }, i) => options[answers[i]]);
  if (answers.length !== questions.length || picked.some((option) => !option)) return null;
  return {
    passed: picked.filter(({ good }) => good).length >= needed,
    lines: picked.map(({ good, text, why }) => ({ ok: good, text: `“${text}” ${why}` })),
  };
}

function checkPlan({ demand, plans }: CapacityExercise, answers: number[]): ExerciseReport | null {
  const plan = plans[answers[0]];
  if (answers.length !== 1 || !plan) return null;
  const lines = checkCapacity(demand, plan);
  if (lines.every(({ ok }) => ok)) return { passed: true, verdict: 'Atendeu ao pico', lines };
  const better = plans.find((other) => checkCapacity(demand, other).every(({ ok }) => ok));
  return { passed: false, verdict: `Não atendeu ao pico.${better ? ` Atenderia: “${better.name}”.` : ''}`, lines };
}

/** Corrige as respostas, ou devolve null se elas não formarem uma entrega válida. */
export function checkExercise(exercise: Exercise, answers: number[]): ExerciseReport | null {
  switch (exercise.kind) {
    case 'budget':
      return checkBudget(exercise, answers);
    case 'risks':
      return checkRisks(exercise, answers);
    case 'briefing':
      return checkBriefing(exercise, answers);
    case 'capacity':
      return checkPlan(exercise, answers);
  }
}

/** Cartas que vão cobrar, semanas depois, o que ficou fora do orçamento. */
export function consequencesOf(exercise: Exercise, answers: number[]): string[] {
  if (exercise.kind !== 'budget') return [];
  return uncoveredThreats(exercise, answers).flatMap(({ cardId }) => cardId ?? []);
}
