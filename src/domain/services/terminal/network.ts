import type { TerminalHost, TerminalTask } from '../../entities/Terminal';
import { fail, runningProcesses, table, type Command, type CommandContext, type CommandResult } from './command';

function ipToNumber(ip: string): number | null {
  const parts = ip.split('.');
  if (parts.length !== 4 || parts.some((part) => !/^\d{1,3}$/.test(part) || Number(part) > 255)) return null;
  return parts.reduce((total, part) => total * 256 + Number(part), 0);
}

const numberToIp = (value: number) =>
  [24, 16, 8, 0].map((shift) => Math.floor(value / 2 ** shift) % 256).join('.');

interface Range {
  first: number;
  last: number;
}

function networkOf(ip: number, prefix: number): Range {
  const size = 2 ** (32 - prefix);
  const first = Math.floor(ip / size) * size;
  return { first, last: first + size - 1 };
}

/** Aceita IP, nome, rede (192.168.0.0/24) e intervalo no último número (192.168.0.1-50). */
function parseTarget(task: TerminalTask, target: string): Range | null {
  const named = task.hosts.find((host) => host.name === target);
  const cidr = /^([\d.]+)\/(\d{1,2})$/.exec(target);
  const span = /^([\d.]+)-(\d{1,3})$/.exec(target);
  const first = ipToNumber(named?.ip ?? cidr?.[1] ?? span?.[1] ?? target);
  if (first === null) return null;
  if (cidr) return Number(cidr[2]) <= 32 ? networkOf(first, Number(cidr[2])) : null;
  if (span) {
    const last = Math.floor(first / 256) * 256 + Number(span[2]);
    return Number(span[2]) <= 255 && last >= first ? { first, last } : null;
  }
  return { first, last: first };
}

function parsePorts(spec: string): Range[] | null {
  if (spec === '-') return [{ first: 1, last: 65535 }];
  const ranges = spec.split(',').map((part) => {
    const match = /^(\d{1,5})(?:-(\d{1,5}))?$/.exec(part);
    return match && { first: Number(match[1]), last: Number(match[2] ?? match[1]) };
  });
  const valid = ranges.every((range) => range && range.first >= 1 && range.last >= range.first && range.last <= 65535);
  return valid ? (ranges as Range[]) : null;
}

const NMAP_USAGE = `nmap [opções] <alvo>
  alvo             um IP (10.0.0.5), uma rede (10.0.0.0/24) ou um intervalo (10.0.0.1-50)
  -sn              só descobre quais aparelhos estão ligados
  -p <portas>      escolhe as portas: -p 22,80  -p 1-1000  -p- (todas)
  -sV              identifica o programa e a versão em cada porta aberta
  -Pn -F -T0..-T5 -v -n --open   também são aceitas`;

interface Scan {
  target: string;
  discoveryOnly: boolean;
  versions: boolean;
  openOnly: boolean;
  ports: Range[] | null;
}

function parseScan({ args, root }: CommandContext): Scan | CommandResult {
  const scan: Scan = { target: '', discoveryOnly: false, versions: false, openOnly: false, ports: null };
  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === '-sn') scan.discoveryOnly = true;
    else if (arg === '-sV' || arg === '-A') scan.versions = true;
    else if (arg === '--open') scan.openOnly = true;
    else if (arg === '-sS') {
      if (!root) return fail('You requested a scan type which requires root privileges.\nQUITTING!');
    } else if (/^-(sT|Pn|F|T[0-5]|v+|n)$/.test(arg)) continue;
    else if (arg.startsWith('-p')) {
      scan.ports = parsePorts(arg.length > 2 ? arg.slice(2) : (args[++i] ?? ''));
      if (!scan.ports) return fail('nmap: portas inválidas. Exemplos: -p 22,80  -p 1-1000  -p-');
    } else if (arg.startsWith('-')) return fail(`nmap: a opção ${arg} não está disponível neste terminal`);
    else if (scan.target) return fail('nmap: informe um alvo só');
    else scan.target = arg;
  }
  if (!scan.target) return fail(`Uso: ${NMAP_USAGE}`);
  if (scan.discoveryOnly && (scan.ports || scan.versions)) {
    return fail('nmap: -sn não examina portas, então não combina com -p nem com -sV');
  }
  return scan;
}

function reportPorts(host: TerminalHost, { ports, versions, openOnly }: Scan) {
  const isWanted = (port: number) => !ports || ports.some(({ first, last }) => port >= first && port <= last);
  const open = host.ports.filter(({ port }) => isWanted(port));
  // Poucas portas pedidas uma a uma: o nmap mostra também as fechadas.
  const single = ports?.every(({ first, last }) => first === last) ? ports.map(({ first }) => first) : [];
  const listed = single.length > 0 && single.length <= 25;
  const closed = listed && !openOnly ? single.filter((port) => !open.some((o) => o.port === port)) : [];
  const total = ports ? ports.reduce((sum, { first, last }) => sum + last - first + 1, 0) : 1000;
  const rows = [
    ...open.map((p) => ({ port: p.port, cells: [`${p.port}/tcp`, 'open', p.service, versions ? p.version : ''] })),
    ...closed.map((port) => ({ port, cells: [`${port}/tcp`, 'closed', 'unknown', ''] })),
  ].sort((a, b) => a.port - b.port).map(({ cells }) => cells);
  const lines: string[] = [];
  if (!listed) lines.push(`Not shown: ${total - open.length} closed tcp ports (conn-refused)`);
  if (rows.length) lines.push(table([['PORT', 'STATE', 'SERVICE', versions ? 'VERSION' : ''], ...rows]));
  return { lines, open };
}

function runNmap(context: CommandContext): CommandResult {
  const scan = parseScan(context);
  if ('output' in scan) return scan;
  const { task, root } = context;
  const range = parseTarget(task, scan.target);
  if (!range) return fail(`Failed to resolve "${scan.target}".\nWARNING: No targets were specified, so 0 hosts scanned.`);

  const inRange = (ip: string) => {
    const value = ipToNumber(ip)!;
    return value >= range.first && value <= range.last;
  };
  const found = task.hosts.filter((host) => inRange(host.ip));
  const events = found.length && task.hosts.every((host) => inRange(host.ip)) ? ['discover'] : [];
  const blocks = found.map((host) => {
    const lines = [
      `Nmap scan report for ${host.name ? `${host.name} (${host.ip})` : host.ip}`,
      `Host is up (${(host.latencyMs / 1000).toFixed(4)}s latency).`,
    ];
    if (!scan.discoveryOnly) {
      const report = reportPorts(host, scan);
      lines.push(...report.lines);
      if (report.open.length) {
        events.push(`ports:${host.ip}`);
        if (scan.versions) events.push(`versions:${host.ip}`);
      }
    }
    // Como no nmap real, o endereço físico só aparece com privilégio.
    if (root && host.ip !== task.address.ip) lines.push(`MAC Address: ${host.mac} (${host.vendor})`);
    return lines.join('\n');
  });
  const total = range.last - range.first + 1;
  const seconds = (1.2 + found.length * (scan.versions ? 6.4 : scan.discoveryOnly ? 0.2 : 0.7)).toFixed(2);
  const count = `${total} IP address${total > 1 ? 'es' : ''} (${found.length} host${found.length === 1 ? '' : 's'} up)`;
  return {
    output: ['Starting Nmap 7.95 ( https://nmap.org )', ...blocks, `Nmap done: ${count} scanned in ${seconds} seconds`].join('\n'),
    events,
  };
}

export const networkCommands = {
  ip: {
    summary: 'mostra o endereço e a rota desta máquina',
    usage: 'ip a        endereço desta máquina\nip r        rota e gateway',
    run({ task, args }): CommandResult {
      const { ip, prefix, gateway } = task.address;
      const { first, last } = networkOf(ipToNumber(ip)!, prefix);
      const topic = args.find((arg) => !arg.startsWith('-')) ?? '';
      if (/^a(d(d(r(ess)?)?)?)?$/.test(topic)) {
        return {
          output: [
            '1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 state UNKNOWN',
            '    inet 127.0.0.1/8 scope host lo',
            '2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 state UP',
            `    inet ${ip}/${prefix} brd ${numberToIp(last)} scope global dynamic eth0`,
          ].join('\n'),
          events: ['address'],
        };
      }
      if (/^r(o(u(t(e)?)?)?)?$/.test(topic)) {
        return {
          output: `default via ${gateway} dev eth0 proto dhcp\n${numberToIp(first)}/${prefix} dev eth0 proto kernel scope link src ${ip}`,
          events: ['address'],
        };
      }
      return fail(`Uso: ${networkCommands.ip.usage}`);
    },
  },
  ping: {
    summary: 'testa se um aparelho responde',
    usage: 'ping <ip ou nome>',
    run({ task, args }): CommandResult {
      const target = args.filter((arg, i) => !arg.startsWith('-') && args[i - 1] !== '-c')[0];
      if (!target) return fail(`Uso: ${networkCommands.ping.usage}`);
      const host = task.hosts.find(({ ip, name }) => ip === target || name === target);
      const ip = host?.ip ?? target;
      if (ipToNumber(ip) === null) return fail(`ping: ${target}: Name or service not known`);
      const replies = host
        ? [1, 2, 3].map((n) => `64 bytes from ${ip}: icmp_seq=${n} ttl=64 time=${host.latencyMs.toFixed(1)} ms`)
        : [];
      return {
        output: [
          `PING ${target} (${ip}) 56(84) bytes of data.`,
          ...replies,
          `--- ${target} ping statistics ---`,
          `3 packets transmitted, ${replies.length} received, ${host ? 0 : 100}% packet loss`,
        ].join('\n'),
      };
    },
  },
  nmap: { summary: 'descobre aparelhos, portas e serviços na rede', usage: NMAP_USAGE, run: runNmap },
  ss: {
    summary: 'lista as conexões desta máquina',
    usage: 'ss -tn            conexões abertas\nss -tln           portas em escuta\nsudo ss -tnp      conexões e o processo dono de cada uma',
    run(context): CommandResult {
      const flags = context.args.join('').replaceAll('-', '');
      if (/[^tunapl]/.test(flags)) return fail(`Uso: ${networkCommands.ss.usage}`);
      const running = runningProcesses(context);
      const rows = context.task.connections.flatMap(({ state, sendQueue, local, peer, pid }) => {
        const owner = running.find((process) => process.pid === pid);
        if (!owner) return [];
        if (!flags.includes('a') && (state === 'LISTEN') !== flags.includes('l')) return [];
        // Sem root, o ss só revela os processos do próprio usuário.
        const visible = flags.includes('p') && (context.root || owner.user === context.task.user);
        return [[state, '0', String(sendQueue), local, peer, visible ? `users:(("${owner.name}",pid=${pid},fd=5))` : '']];
      });
      return {
        output: table([
          ['State', 'Recv-Q', 'Send-Q', 'Local Address:Port', 'Peer Address:Port', flags.includes('p') ? 'Process' : ''],
          ...rows,
        ]),
        events: ['connections'],
      };
    },
  },
} satisfies Record<string, Command>;
