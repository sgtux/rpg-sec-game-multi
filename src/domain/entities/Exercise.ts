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

/** O pico que o sistema precisa aguentar. Os acessos são por segundo. */
export interface Demand {
  normal: number;
  /** Total no auge, incluindo `hostile`. */
  peak: number;
  /** Parte do pico que vem de robôs. */
  hostile?: number;
  /** Duração do auge, em minutos. */
  minutes: number;
  /** Servidores que podem cair durante o pico. */
  failures: number;
  /** Espera aceitável, em minutos, para quem ficar numa fila. */
  maxWait?: number;
  /** Dias até o pico. */
  deadline: number;
  budget: number;
}

export interface CapacityPlan {
  name: string;
  description: string;
  servers: number;
  /** Acessos por segundo que cada servidor atende. */
  perServer: number;
  /** Consultas por segundo que o banco de dados aguenta. */
  database: number;
  /** Porcentagem dos acessos que o cache responde sem ir ao banco. */
  cached?: number;
  /** Porcentagem dos robôs barrada antes dos servidores. */
  filtered?: number;
  /** O que passar do limite do banco espera numa fila, em vez de dar erro. */
  queue?: boolean;
  /** Dias para ficar pronto. */
  days: number;
  cost: number;
}

/** Escolher um plano para um pico de acesso. A resposta é o índice do plano, e as contas dizem se ele atende. */
export interface CapacityExercise {
  kind: 'capacity';
  briefing: string;
  demand: Demand;
  plans: CapacityPlan[];
}

export type Exercise = BudgetExercise | RiskExercise | BriefingExercise | CapacityExercise;

export interface ExerciseReport {
  passed: boolean;
  /** Conclusão própria do exercício, no lugar da genérica. */
  verdict?: string;
  lines: { ok: boolean; text: string }[];
}
