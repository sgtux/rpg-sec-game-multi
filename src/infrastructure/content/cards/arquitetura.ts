import type { Card } from '@/domain/entities/Card';

/** Nélio, do data center: picos de acesso e escolhas de arquitetura. */
export const arquiteturaCards: Card[] = [
  {
    id: 'picoloja',
    levels: [2, 6],
    tag: 'Pico de acesso',
    icon: 'server',
    title: 'Dez vezes mais gente',
    text: '“Esta semana vamos ter um pico muito acima do normal”, avisa Nélio. A loja de um cliente entra em promoção na sexta, e o site mal aguenta um dia movimentado.',
    choices: [
      {
        text: 'Fazer as contas e escolher um plano',
        exercise: 'picoloja',
        success: {
          text: 'Sexta à noite, o gráfico sobe como uma parede. O site nem percebe.',
          effects: { reputation: 1, xp: 4, skills: { network: 1 } },
        },
        failure: {
          text: 'Aos dez minutos de promoção, o site mostra só uma tela de erro. Você anota onde a conta não fechou.',
          effects: { xp: 2 },
        },
      },
      {
        text: 'Deixar como está e torcer',
        success: {
          text: 'O site cai antes da meia-noite. O cliente vende menos do que num dia comum.',
          effects: { reputation: -1, xp: 1 },
        },
      },
    ],
  },
  {
    id: 'picoinscricao',
    levels: [3, 7],
    tag: 'Pico de acesso',
    icon: 'nodes',
    title: 'Todos ao meio-dia',
    text: 'Um concurso abre inscrições na semana que vem. No ano passado, milhares de pessoas viram uma tela de erro e não souberam se estavam inscritas. Nélio quer outra história.',
    choices: [
      {
        text: 'Fazer as contas e escolher um plano',
        exercise: 'picoinscricao',
        success: {
          text: 'Todos recebem “pedido recebido” na hora e a confirmação ainda antes de uma da tarde.',
          effects: { reputation: 1, xp: 5, skills: { network: 1 } },
        },
        failure: {
          text: 'O plano não chega ao fim do dia. O telefone do suporte não para de tocar.',
          effects: { xp: 2 },
        },
      },
      {
        text: 'Pedir que as pessoas evitem o meio-dia',
        success: {
          text: 'O aviso lembra a todos do horário. O pico vem ainda maior.',
          effects: { reputation: -1, xp: 1 },
        },
      },
    ],
  },
  {
    id: 'picopagamento',
    levels: [3, 8],
    tag: 'Pico de acesso',
    icon: 'money',
    title: 'Dia de pagamento',
    text: 'O Banco Cedro pede ajuda: no quinto dia útil, o aplicativo recebe quase o triplo de acessos. E é justo nesse dia que algum servidor resolve parar.',
    choices: [
      {
        text: 'Fazer as contas e escolher um plano',
        exercise: 'picopagamento',
        success: {
          text: 'Às nove da manhã, um servidor cai. Nenhum cliente percebe.',
          effects: { reputation: 1, xp: 5, skills: { network: 1 } },
        },
        failure: {
          text: 'O plano não passa no dia do pagamento. Renan, na agência, atende uma fila que dobra a esquina.',
          effects: { xp: 2 },
        },
      },
      {
        text: 'Reiniciar tudo na véspera',
        success: {
          text: 'Os servidores acordam descansados, e um deles cai do mesmo jeito.',
          effects: { reputation: -1, xp: 1 },
        },
      },
    ],
  },
  {
    id: 'picorobos',
    levels: [4, 8],
    tag: 'Pico de acesso',
    icon: 'bug',
    title: 'Clientes que nunca compram',
    text: 'Falta um dia para um lançamento, e o teste já recebe oito vezes o esperado. Nélio desconfia: “Ninguém aperta o mesmo botão trezentas vezes por minuto.”',
    choices: [
      {
        text: 'Fazer as contas e escolher um plano',
        exercise: 'picorobos',
        success: {
          text: 'Os robôs batem na porta e ficam do lado de fora. Quem quer comprar, compra.',
          effects: { reputation: 1, xp: 5, skills: { network: 1 } },
        },
        failure: {
          text: 'No lançamento, os robôs ocupam o lugar dos clientes. Fica a lição sobre quem você estava atendendo.',
          effects: { xp: 2 },
        },
      },
      {
        text: 'Comemorar o sucesso do lançamento',
        success: {
          text: 'O gráfico é lindo. As vendas são zero.',
          effects: { reputation: -1, xp: 1 },
        },
      },
    ],
  },
];
