import type { GameDuration } from '../rules';
import type { EndReason, OriginId } from './Career';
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
  difficulty: number;
  total: number;
}

export type Change =
  | { kind: 'moral' | 'credits' | 'reputation' | 'heat' | 'xp'; value: number }
  | { kind: 'skill'; skill: SkillId; value: number }
  | { kind: 'item'; item: ItemId };

export interface ChoiceResult {
  cardId: string;
  choiceText: string;
  roll: Roll | null;
  /** Decidido no terminal, sem dado. */
  usedTerminal?: boolean;
  succeeded: boolean;
  text: string;
  changes: Change[];
}

export type Scene =
  /** Livre pela cidade, sem situação aberta. */
  | { type: 'city' }
  | { type: 'card'; cardId: string }
  | { type: 'terminal'; cardId: string; choiceIndex: number; session: TerminalSession }
  | { type: 'result'; result: ChoiceResult }
  | { type: 'promotion' }
  | { type: 'end'; reason: EndReason };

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
  skills: Skills;
  items: ItemId[];
  seenCardIds: string[];
  lastCardId: string | null;
  /** Último NPC atendido: é preciso falar com outro antes de voltar a ele. */
  lastNpcId: string | null;
  log: LogEntry[];
  moralHistory: number[];
  ethicalChoices: number;
  shadyChoices: number;
}

export interface GameState extends Character {
  scene: Scene;
}
