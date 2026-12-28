import type { ComicPanel } from './Comic';
import type { Skills } from './Skill';

export interface Level {
  name: string;
  salary: number;
  /** Experiência necessária para alcançar o nível. */
  xp: number;
  promotionText: string;
}

export type OriginId = 'auto' | 'fac' | 'cur';

export interface Origin {
  name: string;
  description: string;
  bonusLabel: string;
  skills: Partial<Skills>;
  moral: number;
}

/** Rumo da carreira nos níveis finais, definido pela moralidade. */
export type CareerPath = 'white' | 'grey' | 'black';

/** Motivo do fim da partida. */
export type EndReason = 'arrested' | 'career' | 'timeout';

export interface Ending {
  title: string;
  text: string;
  comic: ComicPanel[];
}
