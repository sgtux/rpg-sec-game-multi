import type { GameDuration } from '../rules';
import type { EndReason, OriginId } from './Career';
import type { ExerciseReport } from './Exercise';
import type { ItemId } from './Item';
import type { SkillId, Skills } from './Skill';
import type { TerminalSession } from './Terminal';

export interface LogEntry {
  week: number;
  text: string;
}

export interface Roll {
  die: number;
  skill: SkillId;
  skillValue: number;
  itemBonus: number;
  /** Preparo, foco ou cansaço. */
  extras?: { label: string; value: number }[];
  difficulty: number;
  total: number;
}

export type Change =
  | { kind: 'moral' | 'credits' | 'reputation' | 'heat' | 'xp' | 'energy' | 'focus'; value: number }
  | { kind: 'skill'; skill: SkillId; value: number }
  | { kind: 'item'; item: ItemId };

export interface ChoiceResult {
  cardId: string;
  choiceText: string;
  roll: Roll | null;
  /** Decidido no terminal ou num exercício, sem dado. */
  usedTerminal?: boolean;
  succeeded: boolean;
  text: string;
  changes: Change[];
}

export type Scene =
  /** Livre pela cidade, sem situação aberta. */
  | { type: 'city' }
  | { type: 'card'; cardId: string; prepared?: boolean }
  | { type: 'terminal'; cardId: string; choiceIndex: number; session: TerminalSession }
  | { type: 'exercise'; cardId: string; choiceIndex: number; report: ExerciseReport | null }
  | { type: 'shop'; shopId: string; lastPurchase: { productId: string; changes: Change[] } | null }
  /** Pergunta sobre algo visto semanas antes; `order` embaralha as respostas da lição. */
  | { type: 'review'; cardId: string; order: number[]; answer: number | null }
  | { type: 'result'; result: ChoiceResult }
  | { type: 'promotion' }
  | { type: 'end'; reason: EndReason };

export interface NotebookEntry {
  cardId: string;
  week: number;
  /** Acertou a revisão. */
  reviewed: boolean;
}

/** O personagem e sua trajetória, sem a cena em exibição. */
export interface Character {
  playerName: string;
  originId: OriginId;
  week: number;
  /** Duração escolhida para a partida, em semanas. */
  maxWeeks: GameDuration;
  level: number;
  xp: number;
  credits: number;
  reputation: number;
  heat: number;
  moral: number;
  /** Cai a cada semana e com o preparo; comer e beber recupera. */
  energy: number;
  /** Bônus que o próximo teste consome. */
  focus: number;
  skills: Skills;
  items: ItemId[];
  seenCardIds: string[];
  lastCardId: string | null;
  /** Último NPC atendido: é preciso falar com outro antes de voltar a ele. */
  lastNpcId: string | null;
  /** Lições já vistas, da mais antiga para a mais nova. */
  notebook: NotebookEntry[];
  /** Cartas que chegam sozinhas a partir da semana indicada. */
  scheduled: { cardId: string; week: number }[];
  /** Produtos comprados nesta semana. */
  bought: string[];
  /** Semana da última simulação de crise recompensada. */
  lastCrisisWeek: number | null;
  log: LogEntry[];
  moralHistory: number[];
  ethicalChoices: number;
  shadyChoices: number;
}

export interface GameState extends Character {
  scene: Scene;
}
