import type { ItemId } from './Item';
import type { SkillId, Skills } from './Skill';
import type { TerminalCheck } from './Terminal';

export type IconName =
  | 'mail' | 'lock' | 'server' | 'bug' | 'money' | 'skull' | 'shield' | 'key' | 'wifi'
  | 'chat' | 'search' | 'terminal' | 'book' | 'siren' | 'nodes' | 'file' | 'usb' | 'mic';

export interface Effects {
  moral?: number;
  credits?: number;
  reputation?: number;
  heat?: number;
  xp?: number;
  energy?: number;
  /** Bônus guardado para o próximo teste. */
  focus?: number;
  skills?: Partial<Skills>;
  item?: ItemId;
}

export interface Outcome {
  text: string;
  effects?: Effects;
}

export interface SkillCheck {
  skill: SkillId;
  difficulty: number;
}

export interface Requirement {
  item?: ItemId;
  reputation?: number;
}

export interface Choice {
  text: string;
  cost?: number;
  requires?: Requirement;
  check?: SkillCheck;
  /** Resolvida num terminal simulado, no lugar do dado. Não se combina com `check`. */
  terminal?: TerminalCheck;
  /** Id de um exercício de gestão, também no lugar do dado. */
  exercise?: string;
  success: Outcome;
  /** Usado quando o teste ou a tarefa no terminal falha. */
  failure?: Outcome;
}

/** Condição declarativa: todos os limites informados precisam ser atendidos. */
export interface Condition {
  minMoral?: number;
  maxMoral?: number;
  minHeat?: number;
  minReputation?: number;
}

export interface Card {
  id: string;
  /** Faixa de níveis [mínimo, máximo] em que a carta aparece. */
  levels: [number, number];
  tag: string;
  icon: IconName;
  title: string;
  text: string;
  /** Quando presente, a carta fica fora do sorteio dos NPCs e chega sozinha assim que a condição é atendida. */
  triggeredWhen?: Condition;
  /** Só chega como consequência de um exercício, semanas depois. */
  scheduled?: true;
  /** Peso no sorteio. Sem este campo, o peso é 1. */
  weight?: { normal: number; boosted: number; boostedWhen: Condition };
  /** Ao menos uma opção deve ser livre (sem custo nem requisito), para o jogador nunca travar. */
  choices: Choice[];
}
