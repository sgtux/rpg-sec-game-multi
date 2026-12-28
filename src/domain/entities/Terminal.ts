import type { SkillId } from './Skill';

export interface TerminalPort {
  port: number;
  service: string;
  version: string;
}

export interface TerminalHost {
  ip: string;
  name?: string;
  mac: string;
  vendor: string;
  latencyMs: number;
  ports: TerminalPort[];
}

export interface TerminalProcess {
  pid: number;
  user: string;
  /** Nome curto, como aparece no ss e no pkill. */
  name: string;
  command: string;
  cpu: number;
  /** Conta com sessão remota aberta por este processo, exibida pelo who. */
  session?: { user: string; tty: string; from: string; since: string };
}

export interface TerminalConnection {
  state: 'LISTEN' | 'ESTAB';
  sendQueue: number;
  local: string;
  peer: string;
  pid: number;
}

export type TerminalCommandId =
  | 'ip' | 'ping' | 'nmap' | 'ss' | 'ps' | 'who' | 'kill' | 'pkill' | 'usermod' | 'passwd';

/**
 * Algo que o jogador fez e que o simulador reconhece: `address`, `discover`, `connections`,
 * `processes`, `sessions`, `ports:<ip>`, `versions:<ip>`, `kill:<pid>`, `lock:<conta>` ou `read:<arquivo>`.
 */
export type TerminalEvent = string;

export interface TerminalObjective {
  text: string;
  event: TerminalEvent;
  hint: string;
  /** Ajuda a chegar lá, mas não é exigido para concluir. */
  optional?: boolean;
}

/** Máquina fictícia e o que precisa ser feito nela. Nenhum comando sai da simulação. */
export interface TerminalTask {
  user: string;
  hostname: string;
  briefing: string;
  objectives: TerminalObjective[];
  /** Ações que encerram a tarefa em falha, com a explicação mostrada ao jogador. */
  mistakes: Record<TerminalEvent, string>;
  /** Comandos de sistema disponíveis, além dos básicos (ls, cat, grep...). */
  commands: TerminalCommandId[];
  files: Record<string, string>;
  /** Endereço da máquina na rede. */
  address: { ip: string; prefix: number; gateway: string };
  hosts: TerminalHost[];
  processes: TerminalProcess[];
  connections: TerminalConnection[];
  accounts: string[];
}

/** Liga uma opção de carta a uma tarefa. Mais habilidade significa mais ações. */
export interface TerminalCheck {
  task: string;
  skill: SkillId;
}

export interface TerminalEntry {
  kind: 'input' | 'output' | 'note';
  text: string;
}

export interface TerminalSession {
  transcript: TerminalEntry[];
  events: TerminalEvent[];
  actionsLeft: number;
  outcome: 'success' | 'failure' | null;
}
