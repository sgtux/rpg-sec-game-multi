export const LIKELIHOODS = ['Baixa', 'Média', 'Alta'] as const;
export const IMPACTS = ['Baixo', 'Médio', 'Alto'] as const;
export const TREATMENTS = ['Reduzir', 'Transferir', 'Evitar', 'Aceitar'] as const;

export interface Investment {
  name: string;
  description: string;
  cost: number;
}

export interface Threat {
  name: string;
  /** Índices dos investimentos que a cobrem; basta um. */
  coveredBy: number[];
  covered: string;
  uncovered: string;
  /** Carta que chega semanas depois se ficar descoberta. */
  cardId?: string;
}

/** Escolher investimentos dentro de um limite. As respostas são os índices escolhidos. */
export interface BudgetExercise {
  kind: 'budget';
  briefing: string;
  limit: number;
  investments: Investment[];
  threats: Threat[];
  /** Quantas ameaças podem ficar descobertas. */
  tolerated: number;
}

export interface RiskItem {
  text: string;
  /** Índice em LIKELIHOODS. */
  likelihood: number;
  /** Índice em IMPACTS. */
  impact: number;
  /** Índices aceitos em TREATMENTS. */
  treatments: number[];
  why: string;
}

/** Classificar riscos. São três respostas por risco: probabilidade, impacto e tratamento. */
export interface RiskExercise {
  kind: 'risks';
  briefing: string;
  risks: RiskItem[];
  /** Pontos para passar; cada risco vale dois. */
  needed: number;
}

export interface BriefingQuestion {
  question: string;
  options: { text: string; good: boolean; why: string }[];
}

/** Responder a perguntas de quem não é da área. É uma resposta por pergunta. */
export interface BriefingExercise {
  kind: 'briefing';
  briefing: string;
  questions: BriefingQuestion[];
  needed: number;
}

export type Exercise = BudgetExercise | RiskExercise | BriefingExercise;

export interface ExerciseReport {
  passed: boolean;
  lines: { ok: boolean; text: string }[];
}
