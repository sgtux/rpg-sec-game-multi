import type { TerminalEvent, TerminalTask } from '../../entities/Terminal';

export interface CommandContext {
  task: TerminalTask;
  /** Tudo o que já foi feito; processos encerrados e contas bloqueadas saem daqui. */
  events: readonly TerminalEvent[];
  args: string[];
  /** Executado com sudo. */
  root: boolean;
  /** Saída do comando anterior, quando há `|`. */
  stdin: string | null;
}

export interface CommandResult {
  output: string;
  events?: TerminalEvent[];
  /** Comando errado não gasta ação. */
  failed?: boolean;
}

export interface Command {
  summary: string;
  usage: string;
  /** Ler arquivos e pedir ajuda é livre; mexer na rede ou no sistema gasta uma ação. */
  free?: boolean;
  run(context: CommandContext): CommandResult;
}

export const fail = (output: string): CommandResult => ({ output, failed: true });

export const runningProcesses = ({ task, events }: CommandContext) =>
  task.processes.filter(({ pid }) => !events.includes(`kill:${pid}`));

/** Alinha colunas; a última fica livre. */
export function table(rows: string[][]): string {
  const widths = rows[0].map((_, column) => Math.max(...rows.map((row) => row[column].length)));
  return rows
    .map((row) => row.map((cell, i) => (i < row.length - 1 ? cell.padEnd(widths[i]) : cell)).join(' ').trimEnd())
    .join('\n');
}
