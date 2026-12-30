import type { CrisisMember, CrisisScenario } from '../entities/Crisis';

const POINTS_PER_ANSWER = 2;

/** Pontos de uma pessoa nas etapas já reveladas. */
export const memberPoints = ({ stages }: CrisisScenario, { role, answers }: CrisisMember) =>
  answers.reduce<number>((sum, answer, i) => sum + (stages[i]?.questions[role].options[answer ?? -1]?.points ?? 0), 0);

/** Aproveitamento da equipe, de 0 a 1. */
export function teamScore(scenario: CrisisScenario, members: CrisisMember[]): number {
  const best = members.length * scenario.stages.length * POINTS_PER_ANSWER;
  return best ? members.reduce((sum, member) => sum + memberPoints(scenario, member), 0) / best : 0;
}

export const memberScore = (scenario: CrisisScenario, member: CrisisMember) => teamScore(scenario, [member]);
