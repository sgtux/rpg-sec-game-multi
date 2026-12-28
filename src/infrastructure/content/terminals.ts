import type { TerminalTask } from '@/domain/entities/Terminal';

// Endereços externos vêm das faixas reservadas para documentação (RFC 5737): não são de ninguém.

const wifi: TerminalTask = {
  user: 'voce',
  hostname: 'notebook',
  briefing: 'Você está no Wi-Fi do café. Quase todos os celulares ignoram a varredura, mas alguns aparelhos respondem. Mapeie a rede e veja o que a câmera do balcão deixa aberto.',
  objectives: [
    {
      text: 'Descobrir o endereço da rede',
      event: 'address',
      hint: '"ip a" mostra o seu endereço. O /24 no fim indica que a rede vai do .0 ao .255.',
      optional: true,
    },
    {
      text: 'Listar os aparelhos conectados',
      event: 'discover',
      hint: 'Descubra quem está na rede sem examinar portas: nmap -sn 192.168.0.0/24',
    },
    {
      text: 'Identificar os serviços e as versões da câmera',
      event: 'versions:192.168.0.52',
      hint: 'A câmera do balcão é a 192.168.0.52. A opção -sV identifica versões: nmap -sV 192.168.0.52',
    },
  ],
  mistakes: {},
  commands: ['ip', 'ping', 'nmap'],
  files: {
    '/home/voce/anotacoes.txt': [
      'Passos para mapear uma rede:',
      '1. ver o meu endereço e o tamanho da rede',
      '2. descobrir quem está ligado',
      '3. examinar portas e versões só do aparelho que interessa',
      '',
      'Lembrete: sem autorização do dono, isto pode dar problema.',
    ].join('\n'),
  },
  address: { ip: '192.168.0.23', prefix: 24, gateway: '192.168.0.1' },
  hosts: [
    {
      ip: '192.168.0.1', name: 'roteador.cafe', mac: '02:1A:4C:00:00:01', vendor: 'Roteador doméstico', latencyMs: 1.9,
      ports: [
        { port: 53, service: 'domain', version: 'dnsmasq 2.80' },
        { port: 80, service: 'http', version: 'lighttpd 1.4.55' },
      ],
    },
    { ip: '192.168.0.14', name: 'celular-bia', mac: '02:1A:4C:00:00:0E', vendor: 'Celular', latencyMs: 38.2, ports: [] },
    { ip: '192.168.0.23', name: 'notebook', mac: '02:1A:4C:00:00:17', vendor: 'Este computador', latencyMs: 0.1, ports: [] },
    {
      ip: '192.168.0.37', name: 'impressora-caixa', mac: '02:1A:4C:00:00:25', vendor: 'Impressora', latencyMs: 5.4,
      ports: [{ port: 9100, service: 'jetdirect', version: '' }],
    },
    {
      ip: '192.168.0.52', name: 'camera-balcao', mac: '02:1A:4C:00:00:34', vendor: 'Câmera IP', latencyMs: 7.8,
      ports: [
        { port: 23, service: 'telnet', version: 'BusyBox telnetd' },
        { port: 80, service: 'http', version: 'GoAhead WebServer' },
        { port: 554, service: 'rtsp', version: '' },
      ],
    },
  ],
  processes: [],
  connections: [],
  accounts: [],
};

const plantao: TerminalTask = {
  user: 'analista',
  hostname: 'db01',
  briefing: 'O servidor de banco de dados está enviando muito tráfego para fora. Ache o processo responsável e encerre só ele.',
  objectives: [
    {
      text: 'Ver as conexões abertas',
      event: 'connections',
      hint: 'Liste as conexões e o dono de cada uma: sudo ss -tnp. Os endereços 10.0.2.x são da empresa.',
      optional: true,
    },
    {
      text: 'Descobrir o que o processo suspeito executa',
      event: 'processes',
      hint: 'Veja a linha de comando de cada processo: ps aux. Programa rodando a partir de /tmp é mau sinal.',
      optional: true,
    },
    {
      text: 'Encerrar o envio de dados',
      event: 'kill:4821',
      hint: 'O processo pertence a outro usuário, então precisa de sudo: sudo kill <pid>',
    },
  ],
  mistakes: {
    'kill:812': 'Você derrubou o banco de dados da empresa. Enquanto ele volta, o envio continua.',
    'kill:1140': 'Você derrubou a conexão do sistema de vendas. O envio suspeito continua.',
    'kill:2077': 'Você encerrou a sua própria sessão e ficou trancado para fora.',
  },
  commands: ['ss', 'ps', 'kill', 'pkill', 'ip'],
  files: {
    '/home/analista/plantao.txt': [
      'Servidor db01, contatos e rede',
      '10.0.2.10   este servidor (PostgreSQL, porta 5432)',
      '10.0.2.15   sistema de vendas',
      '10.0.2.40   computador do plantão',
      'Backup: todo dia às 23h, dentro da rede interna. Nada deveria sair para a internet.',
    ].join('\n'),
    '/var/log/alertas.log': [
      '02:41 INFO  trafego de saida normal (1.2 Mbps)',
      '02:52 WARN  trafego de saida acima do padrao (88 Mbps) destino 203.0.113.77',
      '02:58 CRIT  trafego de saida critico (240 Mbps) destino 203.0.113.77',
    ].join('\n'),
  },
  address: { ip: '10.0.2.10', prefix: 24, gateway: '10.0.2.1' },
  hosts: [],
  processes: [
    { pid: 640, user: 'root', name: 'sshd', command: '/usr/sbin/sshd -D', cpu: 0 },
    { pid: 812, user: 'postgres', name: 'postgres', command: '/usr/lib/postgresql/16/bin/postgres -D /var/lib/postgresql/16/main', cpu: 2.1 },
    { pid: 1140, user: 'postgres', name: 'postgres', command: 'postgres: vendas lojadb 10.0.2.15(41822) idle', cpu: 0.4 },
    { pid: 2077, user: 'analista', name: 'sshd', command: 'sshd: analista@pts/0', cpu: 0 },
    { pid: 4821, user: 'postgres', name: 'sync', command: '/tmp/.cache/sync --src /var/lib/postgresql --to 203.0.113.77:443', cpu: 61.7 },
  ],
  connections: [
    { state: 'LISTEN', sendQueue: 128, local: '0.0.0.0:22', peer: '0.0.0.0:*', pid: 640 },
    { state: 'LISTEN', sendQueue: 244, local: '10.0.2.10:5432', peer: '0.0.0.0:*', pid: 812 },
    { state: 'ESTAB', sendQueue: 0, local: '10.0.2.10:5432', peer: '10.0.2.15:41822', pid: 1140 },
    { state: 'ESTAB', sendQueue: 0, local: '10.0.2.10:22', peer: '10.0.2.40:50112', pid: 2077 },
    { state: 'ESTAB', sendQueue: 948216, local: '10.0.2.10:38844', peer: '203.0.113.77:443', pid: 4821 },
  ],
  accounts: [],
};

const exfunc: TerminalTask = {
  user: 'analista',
  hostname: 'git01',
  briefing: 'Alguém que já saiu da empresa ainda entra no servidor de código. Descubra a conta, bloqueie e derrube a sessão dela.',
  objectives: [
    {
      text: 'Ver quem está conectado',
      event: 'sessions',
      hint: 'Use "who" e compare com a lista do RH: cat rh.txt',
      optional: true,
    },
    {
      text: 'Bloquear a conta de quem saiu',
      event: 'lock:rafael.souza',
      hint: 'Rafael Souza foi desligado, mas a conta segue ativa: sudo usermod -L rafael.souza',
    },
    {
      text: 'Derrubar a sessão que já está aberta',
      event: 'kill:3390',
      hint: 'Bloquear a conta não derruba quem já entrou. O "who" mostra o PID da sessão: sudo kill <pid>',
    },
  ],
  mistakes: {
    'lock:julia.lima': 'Você bloqueou Julia, que ainda trabalha aqui. Enquanto desfaz o engano, uma pasta some.',
    'lock:deploy': 'Você bloqueou a conta que publica o site. Enquanto desfaz o engano, uma pasta some.',
    'lock:analista': 'Você bloqueou a sua própria conta.',
    'kill:640': 'Você derrubou o acesso remoto de todos, inclusive o seu.',
    'kill:2950': 'Você derrubou a sessão de Julia no meio do trabalho. Enquanto se explica, uma pasta some.',
    'kill:3102': 'Você encerrou a sua própria sessão e ficou trancado para fora.',
  },
  commands: ['who', 'ps', 'usermod', 'passwd', 'kill', 'pkill'],
  files: {
    '/home/analista/rh.txt': [
      'CONTA           SITUACAO',
      'julia.lima      ativa',
      'rafael.souza    desligado em 12/03',
      'analista        ativa',
      'deploy          conta de sistema, publica o site',
    ].join('\n'),
    '/var/log/auth.log': [
      'Mar 18 08:55:10 git01 sshd[2950]: Accepted publickey for julia.lima from 10.0.3.21 port 50210 ssh2',
      'Mar 18 09:02:44 git01 sshd[3102]: Accepted publickey for analista from 10.0.3.40 port 50877 ssh2',
      'Mar 18 09:11:03 git01 sshd[3388]: Failed password for rafael.souza from 198.51.100.23 port 41200 ssh2',
      'Mar 18 09:11:19 git01 sshd[3390]: Accepted password for rafael.souza from 198.51.100.23 port 41202 ssh2',
      'Mar 18 09:14:52 git01 sudo: rafael.souza : command not allowed ; COMMAND=/bin/rm -rf /srv/git',
    ].join('\n'),
  },
  address: { ip: '10.0.3.5', prefix: 24, gateway: '10.0.3.1' },
  hosts: [],
  processes: [
    { pid: 640, user: 'root', name: 'sshd', command: '/usr/sbin/sshd -D', cpu: 0 },
    {
      pid: 2950, user: 'julia.lima', name: 'sshd', command: 'sshd: julia.lima@pts/0', cpu: 0,
      session: { user: 'julia.lima', tty: 'pts/0', from: '10.0.3.21', since: '08:55' },
    },
    {
      pid: 3102, user: 'analista', name: 'sshd', command: 'sshd: analista@pts/1', cpu: 0,
      session: { user: 'analista', tty: 'pts/1', from: '10.0.3.40', since: '09:02' },
    },
    {
      pid: 3390, user: 'rafael.souza', name: 'sshd', command: 'sshd: rafael.souza@pts/2', cpu: 0.3,
      session: { user: 'rafael.souza', tty: 'pts/2', from: '198.51.100.23', since: '09:11' },
    },
  ],
  connections: [],
  accounts: ['julia.lima', 'rafael.souza', 'analista', 'deploy'],
};

export const terminals: Record<string, TerminalTask> = { wifi, plantao, exfunc };
