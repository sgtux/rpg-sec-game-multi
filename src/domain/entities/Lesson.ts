/** As seis funções do NIST CSF 2.0, usadas para organizar o caderno. */
export const PILLARS = ['govern', 'identify', 'protect', 'detect', 'respond', 'recover'] as const;
export type Pillar = (typeof PILLARS)[number];

export interface Source {
  name: string;
  url: string;
}

/** O que uma situação ensina, mostrado depois da escolha e guardado no caderno. */
export interface Lesson {
  concept: string;
  pillar: Pillar;
  text: string;
  /** Índices das opções recomendadas na carta. */
  best: number[];
  /** Por que as outras opções são piores, ou quando cada uma serve. */
  others: string;
  /** Id em `sources`. */
  source: string;
  /** A primeira resposta é a certa; a ordem muda na hora de exibir. */
  review: { question: string; options: [right: string, wrong: string, wrong: string] };
}

export interface Term {
  term: string;
  meaning: string;
}
