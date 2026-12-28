import { describe, expect, it } from 'vitest';
import type { TerminalSession } from '@/domain/entities/Terminal';
import { MAX_COMMAND_LENGTH, MAX_TERMINAL_ENTRIES, TERMINAL_BASE_ACTIONS } from '@/domain/rules';
import { openSession, runLine } from '@/domain/services/terminal/session';
import { catalog } from '@/infrastructure/content/catalog';
import { SOLUTIONS } from './solutions';

const MINIMUM = TERMINAL_BASE_ACTIONS + 1;
const play = (task: string, lines: string[], actions = MINIMUM): TerminalSession =>
  lines.reduce((session, line) => runLine(catalog.terminals[task], session, line), openSession(actions));
const outputOf = (session: TerminalSession) =>
  session.transcript.filter(({ kind }) => kind === 'output').at(-1)?.text ?? '';

describe('tarefas de terminal', () => {
  it('toda opção com terminal aponta para uma tarefa e tem consequência de falha', () => {
    const used = catalog.cards.flatMap((card) => card.choices).filter((choice) => choice.terminal);
    for (const choice of used) {
      expect(choice.check, choice.text).toBeUndefined();
      expect(choice.failure, choice.text).toBeDefined();
    }
    const tasks = used.map((choice) => choice.terminal!.task).sort();
    expect(tasks).toEqual(Object.keys(catalog.terminals).sort());
    expect(tasks).toEqual(Object.keys(SOLUTIONS).sort());
  });

  it.each(Object.keys(SOLUTIONS))('%s se resolve com a habilidade mínima', (task) => {
    const session = play(task, SOLUTIONS[task]);
    expect(session.outcome).toBe('success');
    expect(session.events).toEqual(expect.arrayContaining(catalog.terminals[task].objectives.map((o) => o.event)));
  });

  it('falha ao desistir, ao esgotar as ações e ao encerrar o processo errado', () => {
    expect(play('wifi', ['exit']).outcome).toBe('failure');
    expect(play('wifi', Array(MINIMUM - 1).fill('ip a')).outcome).toBeNull();
    expect(play('wifi', Array(MINIMUM).fill('ip a')).outcome).toBe('failure');
    expect(play('plantao', ['sudo kill 812']).outcome).toBe('failure');
    expect(play('plantao', ['sudo pkill -u postgres']).outcome).toBe('failure');
  });
});

describe('simulador', () => {
  it('o nmap mostra só o que foi pedido', () => {
    const discovery = outputOf(play('wifi', ['nmap -sn 192.168.0.0/24']));
    expect(discovery).toContain('camera-balcao (192.168.0.52)');
    expect(discovery).toContain('256 IP addresses (5 hosts up)');
    expect(discovery).not.toContain('PORT');
    expect(discovery).not.toContain('MAC Address');
    const ports = outputOf(play('wifi', ['sudo nmap -p 22,23 192.168.0.52']));
    expect(ports).toMatch(/22\/tcp closed/);
    expect(ports).toMatch(/23\/tcp open/);
    expect(ports).not.toContain('80/tcp');
    expect(ports).toContain('MAC Address');
    expect(outputOf(play('wifi', ['nmap 192.168.0.200']))).toContain('0 hosts up');
  });

  it('exige sudo para mexer no que é dos outros, e o erro não gasta ação', () => {
    const session = play('plantao', ['kill 4821', 'ss -tnp', 'comando-errado', 'nmap']);
    expect(session.outcome).toBeNull();
    expect(session.events).not.toContain('kill:4821');
    expect(session.actionsLeft).toBe(MINIMUM - 1);
    expect(outputOf(play('plantao', ['ss -tnp']))).not.toContain('pid=4821');
    expect(outputOf(play('plantao', ['sudo ss -tnp']))).toContain('pid=4821');
  });

  it('lê arquivos, filtra com | e não gasta ação nisso', () => {
    const session = play('exfunc', ['ls /var/log', 'cat /var/log/auth.log | grep -i RAFAEL | tail -n 1']);
    expect(outputOf(session)).toContain('rm -rf /srv/git');
    expect(outputOf(session).split('\n')).toHaveLength(1);
    expect(session.actionsLeft).toBe(MINIMUM);
  });

  it('a sessão encerrada some do who', () => {
    expect(outputOf(play('exfunc', ['sudo kill 3390', 'who']))).not.toContain('rafael.souza');
  });

  it('aguenta entradas estranhas sem quebrar nem crescer sem limite', () => {
    const odd = [
      '|', 'ls |', '| ls', 'sudo', 'sudo sudo', '"', "''", 'cat constructor', 'constructor', '__proto__', 'man __proto__',
      'man', 'nmap -p', 'nmap -p 99999999 1.1.1.1', 'nmap 999.1.1.1', 'nmap 0.0.0.0/0', 'nmap 1.1.1.1/99', 'ls /../..',
      'ls; ls', 'cat $(ls)', 'grep', 'grep (a+)+$', 'tail -n', 'tail -n x rh.txt', 'x'.repeat(5000), '\u0000\n',
    ];
    for (const task of Object.keys(catalog.terminals)) {
      for (const line of odd) expect(() => play(task, [line]), line).not.toThrow();
    }
    const long = play('wifi', Array(300).fill('y'.repeat(5000)));
    expect(long.transcript).toHaveLength(MAX_TERMINAL_ENTRIES);
    expect(Math.max(...long.transcript.map(({ text }) => text.length))).toBeLessThan(MAX_COMMAND_LENGTH + 50);
  });
});
