import type { Card } from '@/domain/entities/Card';

export const oportunidadeCards: Card[] = [
  {
    id: 'bounty',
    levels: [2, 5],
    tag: 'Oportunidade',
    icon: 'terminal',
    title: 'Programa de recompensas',
    text: 'Uma plataforma de bug bounty abriu o programa de uma fintech. Quem achar uma falha grave ganha recompensa e reputação.',
    choices: [
      {
        text: 'Participar do programa de forma legítima',
        check: { skill: 'programming', difficulty: 7 },
        success: {
          text: 'Falha aceita e paga. Seu nome entra no hall da fama da fintech.',
          effects: { moral: 2, credits: 8000, reputation: 2, xp: 3, skills: { programming: 1 } },
        },
        failure: {
          text: 'Outro pesquisador chegou primeiro. Relatório duplicado, sem recompensa.',
          effects: { xp: 1 },
        },
      },
      {
        text: 'Vender a um corretor a falha que você guardou',
        requires: { item: 'acesso' },
        check: { skill: 'programming', difficulty: 7 },
        success: {
          text: 'O corretor paga em cripto. A falha acaba num ataque que atinge mil clientes.',
          effects: { moral: -3, credits: 30000, heat: 2, xp: 2 },
        },
        failure: {
          text: 'O corretor era um investigador disfarçado. Ele agora tem o seu nome e o seu IP.',
          effects: { moral: -3, heat: 3 },
        },
      },
      {
        text: 'Deixar para outra hora',
        success: { text: 'A semana passa sem novidades.' },
      },
    ],
  },
  {
    id: 'blog',
    levels: [2, 5],
    tag: 'Oportunidade',
    icon: 'file',
    title: 'Convite para escrever',
    text: 'Um blog conhecido de segurança convida você para escrever um artigo e alcançar milhares de leitores.',
    choices: [
      {
        text: 'Escrever sobre um caso real, sem expor ninguém',
        success: {
          text: 'O artigo é compartilhado em várias empresas e vira material de treinamento.',
          effects: { moral: 1, reputation: 2, xp: 3, skills: { social: 1 } },
        },
      },
      {
        text: 'Escrever um passo a passo detalhado de ataque',
        success: {
          text: 'O texto viraliza. Metade dos comentários vem de curiosos, e a outra metade, de quem quer usar contra alguém.',
          effects: { moral: -1, credits: 600, reputation: 1, xp: 2 },
        },
      },
      {
        text: 'Recusar, falta tempo',
        success: {
          text: 'A semana passa. O convite vai para outra pessoa.',
          effects: { xp: 1 },
        },
      },
    ],
  },
  {
    id: 'relatorio',
    levels: [3, 5],
    tag: 'Oportunidade',
    icon: 'file',
    title: 'O relatório anual de ameaças',
    text: 'Você foi chamado para escrever um relatório anual sobre tendências de ataque que será citado por várias empresas.',
    choices: [
      {
        text: 'Fazer uma pesquisa honesta, com dados reais',
        check: { skill: 'forensics', difficulty: 6 },
        success: {
          text: 'O relatório vira referência. Empresas passam a pedir a sua opinião.',
          effects: { moral: 1, reputation: 2, xp: 4 },
        },
        failure: {
          text: 'Os dados são fracos, mas você entrega algo decente e honesto.',
          effects: { xp: 2 },
        },
      },
      {
        text: 'Exagerar os números para chamar atenção',
        success: {
          text: 'O relatório viraliza, e a imprensa começa a cobrar de você os números que não existem.',
          effects: { moral: -2, reputation: 1, xp: 2 },
        },
      },
    ],
  },
  {
    id: 'tv',
    levels: [4, 5],
    tag: 'Oportunidade',
    icon: 'mic',
    title: 'Entrevista na TV',
    text: 'Um canal de notícias quer entrevistar você sobre um ataque recente que parou uma grande empresa.',
    choices: [
      {
        text: 'Falar com cuidado, só do que é público',
        success: {
          text: 'Você explica o que aconteceu sem alimentar o pânico. Vários espectadores pedem para você ensinar.',
          effects: { moral: 1, reputation: 2, xp: 3 },
        },
      },
      {
        text: 'Exagerar o risco para parecer mais importante',
        success: {
          text: 'A entrevista dá audiência e deixa muita gente com medo desnecessário.',
          effects: { moral: -1, reputation: 1, xp: 2 },
        },
      },
      {
        text: 'Recusar',
        success: {
          text: 'Você prefere o anonimato. A entrevista vai para outra pessoa.',
          effects: { xp: 1 },
        },
      },
    ],
  },
];
