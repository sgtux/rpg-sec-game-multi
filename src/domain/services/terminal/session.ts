import type { GameCatalog } from '../../entities/GameCatalog';
import type { Character } from '../../entities/GameState';
import type {
  TerminalCheck, TerminalCommandId, TerminalEntry, TerminalObjective, TerminalSession, TerminalTask,
} from '../../entities/Terminal';
import { MAX_COMMAND_LENGTH, MAX_TERMINAL_ENTRIES, PREPARE_BONUS, TERMINAL_BASE_ACTIONS } from '../../rules';
import { itemBonus } from '../choices';
import type { Command, CommandResult } from './command';
import { fileCommands } from './files';
import { networkCommands } from './network';
import { parseLine } from './parse';
import { systemCommands } from './system';

const taskCommands: Record<TerminalCommandId, Command> = { ...networkCommands, ...systemCommands };

export function findTask(catalog: GameCatalog, id: string): TerminalTask {
  const task = catalog.terminals[id];
  if (!task) throw new Error(`Tarefa de terminal desconhecida: ${id}`);
  return task;
}

export const terminalActions = (state: Character, { skill }: TerminalCheck, catalog: GameCatalog, prepared = false) =>
  TERMINAL_BASE_ACTIONS + (prepared ? PREPARE_BONUS : 0) + state.skills[skill] + itemBonus(state, skill, catalog);

export const openSession = (actionsLeft: number): TerminalSession => ({
  transcript: [{ kind: 'note', text: 'Digite "help" para ver os comandos ou "dica" se travar.' }],
  events: [],
  actionsLeft,
  outcome: null,
});

export const isObjectiveDone = (session: TerminalSession, objective: TerminalObjective) =>
  session.events.includes(objective.event);

function findCommand(task: TerminalTask, name: string): Command | null {
  if (Object.hasOwn(fileCommands, name)) return fileCommands[name];
  return task.commands.includes(name as TerminalCommandId) ? taskCommands[name as TerminalCommandId] : null;
}

function helpText(task: TerminalTask): string {
  const line = (name: string, summary: string) => `  ${name.padEnd(9)}${summary}`;
  return [
    'Gastam uma ação:',
    ...task.commands.map((name) => line(name, taskCommands[name].summary)),
    line('dica', 'sugere o próximo passo'),
    'Livres:',
    ...Object.entries(fileCommands).map(([name, { summary }]) => line(name, summary)),
    line('man', 'explica um comando (ex.: man grep)'),
    line('clear', 'limpa a tela'),
    line('exit', 'desiste da tarefa'),
    'Use "sudo" antes do comando para agir como administrador e "|" para filtrar uma saída.',
  ].join('\n');
}

/** Executa as etapas ligadas por `|`. Cada uma recebe a saída da anterior. */
function runStages(task: TerminalTask, session: TerminalSession, stages: string[][]): CommandResult & { cost: number } {
  let stdin: string | null = null;
  let cost = 0;
  const events: string[] = [];
  for (const words of stages) {
    const root = words[0] === 'sudo';
    const [name = '', ...args] = root ? words.slice(1) : words;
    const command = findCommand(task, name);
    if (!command) {
      const output = name ? `bash: ${name}: command not found` : 'Uso: sudo <comando>';
      return { output, failed: true, cost: 0 };
    }
    const result = command.run({ task, events: session.events, args, root, stdin });
    if (result.failed) return { ...result, cost: 0 };
    if (!command.free) cost = 1;
    events.push(...(result.events ?? []));
    stdin = result.output;
  }
  return { output: stdin ?? '', events, cost };
}

/** Interpreta uma linha digitada. Função pura: nada é executado fora desta simulação. */
export function runLine(task: TerminalTask, session: TerminalSession, rawLine: string): TerminalSession {
  const line = rawLine.replace(/[\p{C}\s]+/gu, ' ').trim().slice(0, MAX_COMMAND_LENGTH);
  if (session.outcome || !line) return session;

  const reply = (output: string, change: Partial<TerminalSession> = {}, note?: string): TerminalSession => {
    const added: TerminalEntry[] = [{ kind: 'input', text: line }];
    if (output) added.push({ kind: 'output', text: output });
    if (note) added.push({ kind: 'note', text: note });
    return { ...session, ...change, transcript: [...session.transcript, ...added].slice(-MAX_TERMINAL_ENTRIES) };
  };
  /** Gasta ações e decide se a tarefa terminou. */
  const act = (output: string, cost: number, newEvents: string[] = []): TerminalSession => {
    const events = [...new Set([...session.events, ...newEvents])];
    const actionsLeft = session.actionsLeft - cost;
    const mistake = newEvents.find((event) => Object.hasOwn(task.mistakes, event));
    if (mistake) return reply(output, { events, actionsLeft, outcome: 'failure' }, task.mistakes[mistake]);
    if (task.objectives.every(({ event, optional }) => optional || events.includes(event))) {
      return reply(output, { events, actionsLeft, outcome: 'success' }, 'Tarefa concluída.');
    }
    if (actionsLeft <= 0) {
      return reply(output, { events, actionsLeft, outcome: 'failure' }, 'Suas ações acabaram antes do fim da tarefa.');
    }
    return reply(output, { events, actionsLeft });
  };

  const parsed = parseLine(line);
  if ('error' in parsed) return reply(parsed.error);
  const [name, topic] = parsed.stages[0];
  switch (name) {
    case 'clear':
      return { ...session, transcript: [] };
    case 'exit':
      return reply('', { outcome: 'failure' }, 'Você fechou o terminal sem concluir a tarefa.');
    case 'help':
      return reply(helpText(task));
    case 'man': {
      const command = topic ? findCommand(task, topic) : null;
      return reply(command ? `${topic}: ${command.summary}\n\n${command.usage}` : `Sem manual para "${topic ?? ''}".`);
    }
    case 'dica': {
      const next = task.objectives.find((objective) => !isObjectiveDone(session, objective));
      return act(next?.hint ?? '', 1);
    }
  }
  const result = runStages(task, session, parsed.stages);
  return act(result.output, result.cost, result.events);
}
