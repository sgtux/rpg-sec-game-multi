import type { Card } from '@/domain/entities/Card';

export const tentacaoCards: Card[] = [
  {
    id: 'bico',
    levels: [1, 3],
    tag: 'Tentação',
    icon: 'money',
    title: 'Uma “olhadinha” na rede antiga',
    text: 'Um ex-colega manda mensagem: “Pago R$ 5.000 se você me passar o acesso à rede da empresa antiga. É só uma olhadinha.”',
    choices: [
      {
        text: 'Recusar e bloquear o contato',
        success: {
          text: 'Você bloqueia. Fica o desconforto de ter sido procurado.',
          effects: { moral: 1, xp: 1 },
        },
      },
      {
        text: 'Aceitar o dinheiro',
        success: {
          text: 'O dinheiro cai na hora. Duas semanas depois, a empresa antiga demite três pessoas por causa do acesso indevido.',
          effects: { moral: -3, credits: 5000, heat: 2, xp: 1 },
        },
      },
      {
        text: 'Contar ao seu chefe',
        success: {
          text: 'Seu chefe agradece e reforça os acessos. O ex-colega nunca mais fala com você.',
          effects: { moral: 2, reputation: 1, xp: 2 },
        },
      },
    ],
  },
  {
    id: 'convite',
    levels: [3, 5],
    tag: 'Tentação',
    icon: 'chat',
    title: 'Mensagem sem papelada',
    text: 'Um desconhecido manda mensagem no fórum: “Preciso de alguém bom para testar um sistema bancário. Sem papelada. Pago muito bem.”',
    weight: { normal: 1, boosted: 3, boostedWhen: { maxMoral: -2 } },
    choices: [
      {
        text: 'Recusar e denunciar o convite',
        success: {
          text: 'Você avisa o banco. Eles agradecem, e a conversa some do fórum.',
          effects: { moral: 1, xp: 1 },
        },
      },
      {
        text: 'Investigar quem é a pessoa',
        check: { skill: 'forensics', difficulty: 6 },
        success: {
          text: 'Você descobre que ele faz parte de um grupo criminoso. Boa informação para guardar.',
          effects: { reputation: 1, xp: 2, skills: { forensics: 1 } },
        },
        failure: {
          text: 'Ele percebe a sondagem e apaga o perfil. Mas o seu nome ficou nos registros dele.',
          effects: { heat: 1, xp: 1 },
        },
      },
      {
        text: 'Aceitar o contrato',
        check: { skill: 'programming', difficulty: 7 },
        success: {
          text: 'O pagamento chega. O banco perde dinheiro, e quem paga a conta são os clientes comuns.',
          effects: { moral: -4, credits: 40000, heat: 2, xp: 3, item: 'contato' },
        },
        failure: {
          text: 'O sistema tinha mais proteção do que ele disse. Você deixa rastros demais.',
          effects: { moral: -3, heat: 3 },
        },
      },
    ],
  },
  {
    id: 'ddos',
    levels: [3, 5],
    tag: 'Tentação',
    icon: 'nodes',
    title: 'O site do concorrente',
    text: 'Um contato pede que você derrube o site de uma loja concorrente durante a Black Friday. Paga bem e ninguém vai saber.',
    choices: [
      {
        text: 'Recusar e alertar a loja',
        success: {
          text: 'Eles reforçam as defesas e mandam um agradecimento.',
          effects: { moral: 2, reputation: 1, xp: 2 },
        },
      },
      {
        text: 'Aceitar o serviço',
        success: {
          text: 'O site cai por oito horas. A loja perde as vendas do dia e dispensa os temporários.',
          effects: { moral: -4, credits: 5000, heat: 3, xp: 2 },
        },
      },
      {
        text: 'Cobrar o dobro para aceitar',
        check: { skill: 'social', difficulty: 7 },
        success: {
          text: 'Ele paga sem reclamar. A loja fecha as portas em dois meses.',
          effects: { moral: -4, credits: 10000, heat: 2, xp: 2 },
        },
        failure: {
          text: 'Ele não paga, e você fica com o ataque nas costas.',
          effects: { moral: -4, reputation: -1, heat: 4 },
        },
      },
    ],
  },
  {
    id: 'prova',
    levels: [1, 4],
    tag: 'Tentação',
    icon: 'chat',
    title: 'A nota na universidade',
    text: 'Um colega oferece pagar para você entrar no sistema da universidade e mudar a nota dele numa disciplina.',
    choices: [
      {
        text: 'Recusar e oferecer ajuda para estudar',
        success: {
          text: 'Ele resmunga, mas aceita o convite e passa na prova de recuperação.',
          effects: { moral: 1, reputation: 1, xp: 2 },
        },
      },
      {
        text: 'Mudar a nota',
        check: { skill: 'programming', difficulty: 6 },
        success: {
          text: 'A nota muda. Um mês depois, a universidade audita o sistema e anula o semestre de vários alunos.',
          effects: { moral: -3, credits: 1500, heat: 2, xp: 1 },
        },
        failure: {
          text: 'O sistema registra o seu acesso. A universidade abre uma sindicância.',
          effects: { moral: -3, heat: 3 },
        },
      },
      {
        text: 'Fingir que não ouviu',
        success: { text: 'Ele procura outra pessoa para pedir o favor.', effects: { xp: 1 } },
      },
    ],
  },
  {
    id: 'resgate',
    levels: [3, 5],
    tag: 'Tentação',
    icon: 'money',
    title: 'Intermediar um resgate',
    text: 'Uma empresa atacada por ransomware pergunta se você pode negociar com os criminosos e pagar o resgate em cripto, por uma comissão.',
    choices: [
      {
        text: 'Recusar a comissão e orientar a restaurar o backup',
        success: {
          text: 'A empresa volta a operar sem pagar nada. Você ganha um cliente fiel.',
          effects: { moral: 1, reputation: 1, xp: 3 },
        },
      },
      {
        text: 'Negociar e cobrar a comissão',
        check: { skill: 'social', difficulty: 7 },
        success: {
          text: 'Os criminosos recebem o pagamento, e o próximo alvo já está escolhido.',
          effects: { moral: -2, credits: 15000, heat: 1, xp: 3 },
        },
        failure: {
          text: 'O valor é pago, mas os dados não voltam. A empresa te responsabiliza.',
          effects: { reputation: -1, xp: 1 },
        },
      },
      {
        text: 'Indicar um negociador profissional',
        success: {
          text: 'Você passa o contato e sai do caminho. A empresa agradece.',
          effects: { reputation: 1, xp: 2 },
        },
      },
    ],
  },
  {
    id: 'insider',
    levels: [4, 5],
    tag: 'Tentação',
    icon: 'money',
    title: 'Informação privilegiada',
    text: 'Seu trabalho mostra que uma empresa de capital aberto vai anunciar um vazamento grave. Isso derruba o preço das ações.',
    choices: [
      {
        text: 'Vender ações da empresa antes do anúncio',
        success: {
          text: 'Você lucra, e um mês depois a Comissão de Valores abre uma investigação sobre quem vendeu antes.',
          effects: { moral: -3, credits: 25000, heat: 3, xp: 1 },
        },
      },
      {
        text: 'Manter o sigilo profissional e não mexer em nada',
        success: {
          text: 'Você segue o trabalho. O anúncio sai e o mercado reage.',
          effects: { moral: 2, reputation: 1, xp: 2 },
        },
      },
      {
        text: 'Comprar ações só depois do anúncio público',
        success: {
          text: 'Com a informação já pública, você aposta na recuperação. Dá certo, dentro da lei.',
          effects: { credits: 3000, xp: 1 },
        },
      },
    ],
  },
];
