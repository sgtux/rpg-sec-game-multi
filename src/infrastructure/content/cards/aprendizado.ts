import type { Card } from '@/domain/entities/Card';

export const aprendizadoCards: Card[] = [
  {
    id: 'curso',
    levels: [1, 3],
    tag: 'Aprendizado',
    icon: 'book',
    title: 'Verba de treinamento',
    text: 'A empresa abriu um orçamento para treinamento, mas cobre só metade do custo. Você também pode estudar sozinho.',
    choices: [
      {
        text: 'Pagar o curso de redes (R$ 1.500)',
        cost: 1500,
        success: {
          text: 'Você passa na prova e ganha uma certificação.',
          effects: { xp: 2, skills: { network: 1 }, item: 'cert' },
        },
      },
      {
        text: 'Pagar o curso de criptografia (R$ 1.200)',
        cost: 1200,
        success: {
          text: 'Matemática pesada, mas tudo começa a fazer sentido.',
          effects: { xp: 2, skills: { crypto: 1 } },
        },
      },
      {
        text: 'Treinar por conta própria nos desafios CTF',
        check: { skill: 'programming', difficulty: 5 },
        success: {
          text: 'Três noites de CTF e seu nome entra no ranking do grupo.',
          effects: { xp: 2, skills: { programming: 1 } },
        },
        failure: {
          text: 'Você trava na segunda fase. Aprendeu pouco, mas aprendeu.',
          effects: { xp: 1 },
        },
      },
    ],
  },
  {
    id: 'escola',
    levels: [2, 5],
    tag: 'Aprendizado',
    icon: 'shield',
    title: 'Aula numa escola técnica',
    text: 'Uma escola técnica convidou você para falar sobre segurança digital para jovens de 15 anos.',
    choices: [
      {
        text: 'Aceitar e preparar uma aula prática',
        success: {
          text: 'Os alunos fazem mil perguntas. Um deles quer saber como virar hacker de verdade.',
          effects: { moral: 2, reputation: 1, xp: 2, skills: { social: 1 } },
        },
      },
      {
        text: 'Recusar, falta tempo',
        success: { text: 'A semana passa corrida, mas sem sobressaltos.', effects: { xp: 1 } },
      },
    ],
  },
  {
    id: 'conf',
    levels: [3, 5],
    tag: 'Aprendizado',
    icon: 'mic',
    title: 'Conferência de segurança',
    text: 'A maior conferência de segurança do estado abriu inscrições. Há palestras, networking e uma competição de CTF.',
    choices: [
      {
        text: 'Palestrar sobre uma descoberta sua (R$ 600)',
        cost: 600,
        requires: { reputation: 2 },
        success: {
          text: 'A sala lota. Três recrutadores pedem o seu contato.',
          effects: { moral: 1, reputation: 2, xp: 3 },
        },
      },
      {
        text: 'Disputar o CTF da conferência',
        check: { skill: 'programming', difficulty: 7 },
        success: {
          text: 'Você termina entre os cinco primeiros e leva o prêmio em dinheiro.',
          effects: { credits: 3000, reputation: 2, xp: 3, skills: { programming: 1 } },
        },
        failure: {
          text: 'Você trava no desafio final, mas volta com ideias novas.',
          effects: { xp: 1 },
        },
      },
      {
        text: 'Fazer networking nos bastidores',
        success: {
          text: 'Você troca contatos e aprende como o mercado se organiza.',
          effects: { reputation: 1, xp: 2, skills: { social: 1 } },
        },
      },
    ],
  },
  {
    id: 'mentoria',
    levels: [1, 4],
    tag: 'Aprendizado',
    icon: 'book',
    title: 'Uma mentora na equipe',
    text: 'Uma analista sênior oferece mentoria em troca de você ajudar a organizar a documentação de segurança da empresa.',
    choices: [
      {
        text: 'Aceitar a mentoria',
        success: {
          text: 'Você escreve procedimentos e aprende como ela pensa durante um incidente.',
          effects: { reputation: 1, xp: 3, skills: { forensics: 1 } },
        },
      },
      {
        text: 'Recusar e seguir sozinho',
        success: {
          text: 'Você mantém a rotina de sempre. A oferta não volta tão cedo.',
          effects: { xp: 1 },
        },
      },
    ],
  },
  {
    id: 'pos',
    levels: [3, 5],
    tag: 'Aprendizado',
    icon: 'book',
    title: 'Bolsa de estudos',
    text: 'A empresa oferece uma bolsa parcial para um curso avançado. Dá para escolher só uma área.',
    choices: [
      {
        text: 'Criptografia avançada (R$ 3.500)',
        cost: 3500,
        success: {
          text: 'Você passa meses entre provas matemáticas, e sai pensando como um atacante.',
          effects: { xp: 3, skills: { crypto: 1 } },
        },
      },
      {
        text: 'Forense digital (R$ 4.000)',
        cost: 4000,
        success: {
          text: 'Você aprende a reconstruir um ataque a partir de pedaços de registros.',
          effects: { xp: 3, skills: { forensics: 1 } },
        },
      },
      {
        text: 'Engenharia social aplicada (R$ 2.500)',
        cost: 2500,
        success: {
          text: 'Você estuda psicologia, persuasão e como as pessoas decidem sob pressão.',
          effects: { xp: 3, skills: { social: 1 } },
        },
      },
      {
        text: 'Deixar a bolsa para outra pessoa',
        success: {
          text: 'Você guarda o dinheiro e segue com a rotina. A bolsa vai para um colega.',
          effects: { xp: 1 },
        },
      },
    ],
  },
];
