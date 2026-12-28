import type { Card } from '@/domain/entities/Card';

export const criseCards: Card[] = [
  {
    id: 'phishing',
    levels: [1, 3],
    tag: 'Crise',
    icon: 'mail',
    title: 'O link do fornecedor',
    text: 'Uma colega clicou num link de “fornecedor” e agora o e-mail dela manda mensagens estranhas para a empresa inteira.',
    choices: [
      {
        text: 'Isolar a conta e avisar o time de segurança',
        success: {
          text: 'A conta é bloqueada em minutos. O time de segurança registra o incidente em seu nome.',
          effects: { moral: 1, reputation: 1, xp: 2 },
        },
      },
      {
        text: 'Abrir o link numa máquina isolada para analisar',
        check: { skill: 'network', difficulty: 6 },
        success: {
          text: 'Você mapeia o domínio falso e entrega a lista de indicadores. O relatório vira modelo para a empresa.',
          effects: { reputation: 1, xp: 3, skills: { network: 1 } },
        },
        failure: {
          text: 'O seu laptop também é infectado. Você perde um dia e paga o conserto.',
          effects: { credits: -450, xp: 1 },
        },
      },
      {
        text: 'Responder ao golpista para ver até onde ele vai',
        check: { skill: 'social', difficulty: 6 },
        success: {
          text: 'Você arranca informações do golpista. Funcionou, mas era um risco que ninguém pediu.',
          effects: { moral: -1, xp: 2, skills: { social: 1 } },
        },
        failure: {
          text: 'O golpista percebe e some. Seu IP ficou registrado na conversa.',
          effects: { moral: -1, heat: 1, xp: 1 },
        },
      },
    ],
  },
  {
    id: 'ransom',
    levels: [3, 5],
    tag: 'Crise',
    icon: 'siren',
    title: 'Segunda-feira negra',
    text: 'Segunda de manhã, o servidor de arquivos está criptografado e uma mensagem exige pagamento em criptomoeda. O chefe pede socorro.',
    choices: [
      {
        text: 'Isolar a rede e conter o ataque',
        check: { skill: 'network', difficulty: 7 },
        success: {
          text: 'Você corta os segmentos infectados a tempo. Só dois setores ficam parados.',
          effects: { moral: 1, credits: 3000, reputation: 2, xp: 4 },
        },
        failure: {
          text: 'A contenção é lenta. O ataque se espalha antes de você isolar tudo.',
          effects: { reputation: -1, xp: 2 },
        },
      },
      {
        text: 'Investigar a origem e preservar as evidências',
        check: { skill: 'forensics', difficulty: 7 },
        success: {
          text: 'Seu relatório identifica a entrada do ataque e vira prova para a perícia.',
          effects: { reputation: 2, xp: 4, skills: { forensics: 1 } },
        },
        failure: {
          text: 'As evidências estão corrompidas. Você aproveita o que dá.',
          effects: { xp: 2 },
        },
      },
      {
        text: 'Aproveitar o caos para copiar dados sigilosos',
        check: { skill: 'programming', difficulty: 7 },
        success: {
          text: 'Você copia a base de clientes. Dois meses depois, ela aparece à venda e a empresa demite quarenta pessoas.',
          effects: { moral: -4, credits: 15000, heat: 2, xp: 2 },
        },
        failure: {
          text: 'O seu acesso é flagrado no meio da crise. Fica claro quem estava mexendo onde não devia.',
          effects: { moral: -4, reputation: -2, heat: 4 },
        },
      },
    ],
  },
  {
    id: 'backup',
    levels: [1, 3],
    tag: 'Crise',
    icon: 'server',
    title: 'O backup que ninguém testou',
    text: 'O servidor de arquivos falha de manhã. Só então alguém lembra que o backup nunca foi testado numa restauração.',
    choices: [
      {
        text: 'Tentar restaurar os dados agora',
        check: { skill: 'network', difficulty: 5 },
        success: {
          text: 'A restauração funciona, com algumas horas de atraso. O chefe respira aliviado.',
          effects: { credits: 500, reputation: 2, xp: 3 },
        },
        failure: {
          text: 'Metade dos arquivos vem corrompida. Dá para recuperar o essencial, mas a lição fica.',
          effects: { reputation: -1, xp: 1 },
        },
      },
      {
        text: 'Restaurar só o essencial e criar uma rotina mensal de testes',
        success: {
          text: 'A rotina entra no calendário da TI. Na próxima falha, ninguém vai precisar torcer.',
          effects: { moral: 1, reputation: 1, xp: 2, skills: { network: 1 } },
        },
      },
    ],
  },
  {
    id: 'exfunc',
    levels: [2, 5],
    tag: 'Crise',
    icon: 'siren',
    title: 'O ex-funcionário revoltado',
    text: 'Um ex-funcionário ainda tem um acesso ativo e ameaça apagar o repositório de código da empresa.',
    choices: [
      {
        text: 'Revogar os acessos e rastrear os logins',
        terminal: { task: 'exfunc', skill: 'network' },
        success: {
          text: 'Você corta o acesso a tempo e guarda as evidências. A ameaça nunca se concretiza.',
          effects: { moral: 1, reputation: 2, xp: 3 },
        },
        failure: {
          text: 'Ele apaga uma pasta antes de você bloquear tudo. Dá para restaurar do backup.',
          effects: { reputation: -1, xp: 1 },
        },
      },
      {
        text: 'Conversar com ele e propor um acordo',
        check: { skill: 'social', difficulty: 6 },
        success: {
          text: 'Ele desabafa, o RH resolve a pendência e a ameaça acaba.',
          effects: { moral: 1, reputation: 1, xp: 3 },
        },
        failure: {
          text: 'Ele se irrita ainda mais. Você acaba bloqueando o acesso de qualquer jeito.',
          effects: { xp: 1 },
        },
      },
    ],
  },
  {
    id: 'culpado',
    levels: [3, 5],
    tag: 'Crise',
    icon: 'siren',
    title: 'Procura-se um culpado',
    text: 'A imprensa publica que dados de clientes vazaram da empresa. A diretoria quer saber de quem foi a culpa antes do fim do dia.',
    choices: [
      {
        text: 'Provar com os logs o que de fato aconteceu',
        check: { skill: 'forensics', difficulty: 7 },
        success: {
          text: 'O relatório mostra uma falha de configuração antiga. Ninguém é demitido injustamente.',
          effects: { moral: 1, reputation: 2, xp: 4 },
        },
        failure: {
          text: 'Os logs estão incompletos. A diretoria perde a paciência.',
          effects: { reputation: -1, xp: 1 },
        },
      },
      {
        text: 'Apontar o colega mais antipático',
        success: {
          text: 'Ele é demitido. Semanas depois, descobrem que o erro foi de configuração, e que você sabia.',
          effects: { moral: -3, heat: 1, xp: 1 },
        },
      },
      {
        text: 'Assumir a parte que é sua',
        success: {
          text: 'A diretoria fica irritada, mas o time passa a confiar em você.',
          effects: { moral: 2, reputation: -1, xp: 2 },
        },
      },
    ],
  },
  {
    id: 'botnet',
    levels: [4, 5],
    tag: 'Crise',
    icon: 'nodes',
    title: 'O ataque no dia do lançamento',
    text: 'Um ataque de negação de serviço mira o site da empresa durante o lançamento de um produto novo.',
    choices: [
      {
        text: 'Ativar a mitigação e redirecionar o tráfego',
        check: { skill: 'network', difficulty: 8 },
        success: {
          text: 'O site aguenta o ataque, e o lançamento acontece sem sobressaltos.',
          effects: { credits: 4000, reputation: 2, xp: 4 },
        },
        failure: {
          text: 'A mitigação demora. O site cai por quarenta minutos.',
          effects: { reputation: -1, xp: 2 },
        },
      },
      {
        text: 'Rastrear a origem da botnet',
        check: { skill: 'forensics', difficulty: 8 },
        success: {
          text: 'Você identifica o provedor que hospeda os servidores de comando e entrega à polícia.',
          effects: { moral: 1, reputation: 2, xp: 4, skills: { forensics: 1 } },
        },
        failure: {
          text: 'Os atacantes são hábeis. Você consegue só um pedaço do caminho.',
          effects: { xp: 2 },
        },
      },
      {
        text: 'Contratar proteção de emergência (R$ 6.000)',
        cost: 6000,
        success: {
          text: 'O serviço resolve em minutos. Ninguém aprende nada, mas o lançamento acontece.',
          effects: { reputation: 1, xp: 2 },
        },
      },
    ],
  },
];
