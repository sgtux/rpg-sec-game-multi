import type { SkillId } from './Skill';

export const CRISIS_ROLES = ['technical', 'legal', 'communication', 'business'] as const;
export type CrisisRole = (typeof CRISIS_ROLES)[number];

export interface CrisisOption {
  text: string;
  points: 0 | 1 | 2;
  why: string;
}

export interface CrisisStage {
  title: string;
  text: string;
  questions: Record<CrisisRole, { question: string; options: CrisisOption[] }>;
}

export interface CrisisScenario {
  title: string;
  intro: string;
  roles: Record<CrisisRole, { name: string; mission: string; skill: SkillId }>;
  stages: CrisisStage[];
}

export interface CrisisMember {
  id: string;
  name: string;
  role: CrisisRole;
  /** Uma resposta por etapa; null para quem não respondeu a tempo. */
  answers: (number | null)[];
}

export type CrisisPhase = 'lobby' | 'question' | 'feedback' | 'done';

/** O que todos na cidade recebem. As respostas da etapa em andamento ficam ocultas. */
export interface CrisisView {
  phase: CrisisPhase;
  hostId: string;
  stage: number;
  secondsLeft: number;
  members: CrisisMember[];
  /** Quem já respondeu à etapa atual. */
  answeredIds: string[];
}
