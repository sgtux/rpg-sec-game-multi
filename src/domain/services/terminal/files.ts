import { fail, type Command, type CommandContext, type CommandResult } from './command';

const homeOf = ({ task }: CommandContext) => `/home/${task.user}`;

function resolvePath(context: CommandContext, path: string): string {
  const home = homeOf(context);
  const full = path.startsWith('~') ? home + path.slice(1) : path.startsWith('/') ? path : `${home}/${path}`;
  const parts: string[] = [];
  for (const part of full.split('/')) {
    if (part === '..') parts.pop();
    else if (part && part !== '.') parts.push(part);
  }
  return `/${parts.join('/')}`;
}

interface Source {
  name: string;
  content: string;
  path?: string;
}

/** Lê os arquivos pedidos ou, sem nenhum, a saída do comando anterior. */
function readSources(context: CommandContext, command: string, names: string[]): Source[] | CommandResult {
  if (!names.length) {
    return context.stdin === null ? fail(`${command}: informe um arquivo`) : [{ name: '-', content: context.stdin }];
  }
  const sources: Source[] = [];
  for (const name of names) {
    const path = resolvePath(context, name);
    if (!Object.hasOwn(context.task.files, path)) {
      const isFolder = Object.keys(context.task.files).some((file) => file.startsWith(`${path}/`));
      return fail(`${command}: ${name}: ${isFolder ? 'Is a directory' : 'No such file or directory'}`);
    }
    sources.push({ name, path, content: context.task.files[path] });
  }
  return sources;
}

const readEvents = (sources: Source[]) => sources.flatMap(({ path }) => (path ? [`read:${path}`] : []));
const isResult = (value: Source[] | CommandResult): value is CommandResult => !Array.isArray(value);

function edge(command: 'head' | 'tail'): Command['run'] {
  return (context) => {
    let count = 10;
    const names: string[] = [];
    for (let i = 0; i < context.args.length; i++) {
      const arg = context.args[i];
      const number = arg === '-n' ? context.args[++i] : /^-n?(\d+)$/.exec(arg)?.[1];
      if (number === undefined && !arg.startsWith('-')) names.push(arg);
      else if (number && /^\d+$/.test(number)) count = Number(number);
      else return fail(`${command}: opção inválida: ${arg}`);
    }
    const sources = readSources(context, command, names);
    if (isResult(sources)) return sources;
    const cut = (text: string) => {
      const lines = text.split('\n');
      return (command === 'head' ? lines.slice(0, count) : lines.slice(Math.max(0, lines.length - count))).join('\n');
    };
    return { output: sources.map(({ content }) => cut(content)).join('\n'), events: readEvents(sources) };
  };
}

export const fileCommands: Record<string, Command> = {
  ls: {
    summary: 'lista arquivos',
    usage: 'ls [pasta]        ex.: ls /var/log',
    free: true,
    run(context) {
      const target = context.args.find((arg) => !arg.startsWith('-')) ?? '~';
      const path = resolvePath(context, target);
      const files = Object.keys(context.task.files);
      if (files.includes(path)) return { output: target };
      const prefix = path === '/' ? '/' : `${path}/`;
      const inside = files.filter((file) => file.startsWith(prefix)).map((file) => {
        const [name, ...rest] = file.slice(prefix.length).split('/');
        return rest.length ? `${name}/` : name;
      });
      if (!inside.length && path !== homeOf(context)) {
        return fail(`ls: cannot access '${target}': No such file or directory`);
      }
      return { output: [...new Set(inside)].sort().join('\n') };
    },
  },
  cat: {
    summary: 'mostra um arquivo',
    usage: 'cat <arquivo>',
    free: true,
    run(context) {
      const sources = readSources(context, 'cat', context.args);
      if (isResult(sources)) return sources;
      return { output: sources.map(({ content }) => content).join('\n'), events: readEvents(sources) };
    },
  },
  grep: {
    summary: 'filtra linhas que contêm um texto',
    usage: 'grep [-i] [-v] [-n] [-c] <texto> [arquivo]        ex.: ps aux | grep ssh',
    free: true,
    // Busca literal, de propósito: uma expressão regular do jogador poderia travar o servidor.
    run(context) {
      const flags = context.args.filter((arg) => /^-[a-zA-Z]+$/.test(arg)).join('').replaceAll('-', '');
      const unknown = /[^ivnc]/.exec(flags);
      if (unknown) return fail(`grep: a opção -${unknown[0]} não está disponível neste terminal`);
      const [pattern, ...names] = context.args.filter((arg) => !/^-[a-zA-Z]+$/.test(arg));
      if (pattern === undefined) return fail(`Uso: ${fileCommands.grep.usage}`);
      const sources = readSources(context, 'grep', names);
      if (isResult(sources)) return sources;
      const fold = (text: string) => (flags.includes('i') ? text.toLowerCase() : text);
      const output = sources.flatMap(({ name, content }) => {
        const prefix = sources.length > 1 ? `${name}:` : '';
        const found = content
          .split('\n')
          .map((line, i) => ({ line, number: i + 1 }))
          .filter(({ line }) => fold(line).includes(fold(pattern)) !== flags.includes('v'));
        if (flags.includes('c')) return [`${prefix}${found.length}`];
        return found.map(({ line, number }) => `${prefix}${flags.includes('n') ? `${number}:` : ''}${line}`);
      });
      return { output: output.join('\n'), events: readEvents(sources) };
    },
  },
  head: { summary: 'mostra o começo', usage: 'head [-n linhas] [arquivo]', free: true, run: edge('head') },
  tail: { summary: 'mostra o final', usage: 'tail [-n linhas] [arquivo]', free: true, run: edge('tail') },
  pwd: {
    summary: 'mostra a pasta atual',
    usage: 'pwd',
    free: true,
    run: (context) => ({ output: homeOf(context) }),
  },
  whoami: {
    summary: 'mostra o usuário atual',
    usage: 'whoami',
    free: true,
    run: ({ task, root }) => ({ output: root ? 'root' : task.user }),
  },
};
