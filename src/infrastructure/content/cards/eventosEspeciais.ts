import type { Card } from '@/domain/entities/Card';

/** Eventos que têm prioridade no sorteio assim que a condição é atendida. A ordem define a precedência. */
export const eventoEspecialCards: Card[] = [
  {
    id: 'intimacao',
    levels: [1, 5],
    tag: 'Crise',
    icon: 'siren',
    title: 'Visita inesperada',
    text: 'Dois investigadores aparecem na empresa com perguntas sobre acessos suspeitos que levam ao seu usuário.',
    triggeredWhen: { minHeat: 5 },
    choices: [
      {
        text: 'Colaborar e contar parte da verdade',
        success: {
          text: 'Você entrega o que sabe. A pressão diminui, mas sua imagem na empresa leva um golpe.',
          effects: { moral: 1, reputation: -1, heat: -3, xp: 1 },
        },
      },
      {
        text: 'Contratar um advogado (R$ 4.000)',
        cost: 4000,
        success: {
          text: 'O advogado cuida da conversa. Você sai sem acusações formais, por enquanto.',
          effects: { heat: -3 },
        },
      },
      {
        text: 'Apagar logs e cobrir o rastro',
        check: { skill: 'forensics', difficulty: 8 },
        success: {
          text: 'Os logs somem. Resta saber se alguém tem cópia.',
          effects: { moral: -1, heat: -4 },
        },
        failure: {
          text: 'Você apagou parte dos logs, e alguém tinha cópia. Agora há também obstrução.',
          effects: { moral: -2, reputation: -1, heat: 3 },
        },
      },
    ],
  },
  {
    id: 'delacao',
    levels: [3, 5],
    tag: 'Redenção',
    icon: 'shield',
    title: 'Uma saída',
    text: 'A polícia propõe um acordo: você ajuda a derrubar um grupo criminoso e, em troca, a pena é reduzida.',
    triggeredWhen: { maxMoral: -4, minHeat: 4 },
    choices: [
      {
        text: 'Aceitar e trabalhar com a polícia',
        success: {
          text: 'Meses depois, o grupo cai. Você carrega o peso do que fez, mas dorme melhor.',
          effects: { moral: 4, credits: -20000, reputation: -1, heat: -5, xp: 3 },
        },
      },
      {
        text: 'Recusar',
        success: { text: 'Você recusa. A pressão aumenta.', effects: { moral: -1, heat: 1 } },
      },
    ],
  },
  {
    id: 'agencia',
    levels: [4, 5],
    tag: 'Convite',
    icon: 'shield',
    title: 'Proposta do governo',
    text: 'Uma agência de segurança cibernética faz uma proposta de contratação. Salário bom, trabalho importante e vida discreta.',
    triggeredWhen: { minMoral: 4, minReputation: 4 },
    choices: [
      {
        text: 'Aceitar a vaga',
        success: {
          text: 'Você entra para o time que protege serviços essenciais. O trabalho é pesado e silencioso.',
          effects: { moral: 1, credits: 10000, reputation: 2, xp: 5 },
        },
      },
      {
        text: 'Recusar e continuar do jeito que está',
        success: {
          text: 'Você prefere a liberdade. A proposta fica guardada.',
          effects: { xp: 1 },
        },
      },
    ],
  },
  {
    id: 'sindicato',
    levels: [4, 5],
    tag: 'Convite',
    icon: 'skull',
    title: 'O grupo bate à porta',
    text: 'Um grupo organizado convida você a trabalhar com eles em caráter permanente. O pagamento é alto, e a saída é complicada.',
    triggeredWhen: { maxMoral: -5 },
    choices: [
      {
        text: 'Aceitar e entrar para o grupo',
        success: {
          text: 'Você ganha ferramentas, dinheiro e inimigos. Ninguém mais sabe o seu nome real.',
          effects: { moral: -3, credits: 50000, heat: 2, xp: 5, item: 'sindicato' },
        },
      },
      {
        text: 'Recusar',
        success: {
          text: 'Eles respeitam a resposta e avisam que a oferta não vale para sempre.',
          effects: { moral: 1, xp: 1 },
        },
      },
    ],
  },
];
