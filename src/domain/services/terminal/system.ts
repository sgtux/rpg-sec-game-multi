import type { TerminalProcess } from '../../entities/Terminal';
import { fail, runningProcesses, table, type Command, type CommandContext, type CommandResult } from './command';

function stop(context: CommandContext, command: string, targets: TerminalProcess[]): CommandResult {
  const denied = targets.find(({ user }) => !context.root && user !== context.task.user);
  if (denied) return fail(`${command}: (${denied.pid}) - Operation not permitted`);
  return { output: '', events: targets.map(({ pid }) => `kill:${pid}`) };
}

function lock(context: CommandContext, command: string, flag: string, done: string): CommandResult {
  const { task, args, root } = context;
  const account = args.find((arg) => !arg.startsWith('-'));
  if (args.length !== 2 || !args.includes(flag) || !account) return fail(`Uso: sudo ${command} ${flag} <conta>`);
  if (!root) return fail(`${command}: Permission denied.`);
  if (!task.accounts.includes(account)) return fail(`${command}: user '${account}' does not exist`);
  return { output: done, events: [`lock:${account}`] };
}

export const systemCommands = {
  ps: {
    summary: 'lista os processos',
    usage: 'ps aux        ex.: ps aux | grep ssh',
    run(context): CommandResult {
      const all = /[ae]/i.test(context.args.join(''));
      const rows = runningProcesses(context)
        .filter(({ user }) => all || user === context.task.user)
        .map(({ user, pid, cpu, command }) => [user, String(pid), cpu.toFixed(1), command]);
      return { output: table([['USER', 'PID', '%CPU', 'COMMAND'], ...rows]), events: all ? ['processes'] : [] };
    },
  },
  who: {
    summary: 'mostra quem está conectado',
    usage: 'who',
    run(context): CommandResult {
      const rows = runningProcesses(context).flatMap(({ pid, session }) =>
        session ? [[session.user, session.tty, session.since, String(pid), `(${session.from})`]] : [],
      );
      return { output: table([['NAME', 'LINE', 'TIME', 'PID', 'COMMENT'], ...rows]), events: ['sessions'] };
    },
  },
  kill: {
    summary: 'encerra um processo pelo número',
    usage: 'kill [-9] <pid>        (processos de outros usuários pedem sudo)',
    run(context): CommandResult {
      const pids = context.args.filter((arg) => !/^-(9|15|KILL|TERM|SIGKILL|SIGTERM)$/.test(arg));
      if (!pids.length || pids.some((pid) => !/^\d+$/.test(pid))) return fail(`Uso: ${systemCommands.kill.usage}`);
      const running = runningProcesses(context);
      const targets: TerminalProcess[] = [];
      for (const pid of pids) {
        const target = running.find((process) => process.pid === Number(pid));
        if (!target) return fail(`kill: (${pid}) - No such process`);
        targets.push(target);
      }
      return stop(context, 'kill', targets);
    },
  },
  pkill: {
    summary: 'encerra processos pelo nome ou pelo dono',
    usage: 'pkill <nome>\npkill -u <conta>',
    run(context): CommandResult {
      const args = context.args.filter((arg) => !/^-(9|15|KILL|TERM)$/.test(arg));
      const byUser = args[0] === '-u';
      const wanted = args[byUser ? 1 : 0];
      if (!wanted || args.length !== (byUser ? 2 : 1)) return fail(`Uso: ${systemCommands.pkill.usage}`);
      const targets = runningProcesses(context).filter(({ user, name }) => (byUser ? user === wanted : name === wanted));
      return targets.length ? stop(context, 'pkill', targets) : fail('pkill: nenhum processo encontrado');
    },
  },
  usermod: {
    summary: 'bloqueia uma conta',
    usage: 'sudo usermod -L <conta>',
    run: (context) => lock(context, 'usermod', '-L', ''),
  },
  passwd: {
    summary: 'bloqueia a senha de uma conta',
    usage: 'sudo passwd -l <conta>',
    run: (context) => lock(context, 'passwd', '-l', 'passwd: password changed.'),
  },
} satisfies Record<string, Command>;
