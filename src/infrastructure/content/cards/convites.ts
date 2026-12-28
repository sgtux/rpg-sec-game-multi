import type { Card } from '@/domain/entities/Card';

export const conviteCards: Card[] = [
  {
    id: 'socio',
    levels: [4, 5],
    tag: 'Convite',
    icon: 'chat',
    title: 'Uma startup de segurança',
    text: 'Uma startup nova de segurança convida você para ser sócio. O risco é alto, o potencial também.',
    choices: [
      {
        text: 'Entrar como sócio',
        success: {
          text: 'Os primeiros meses são puxados, mas o primeiro grande cliente já assina um contrato.',
          effects: { credits: 10000, reputation: 2, xp: 4 },
        },
      },
      {
        text: 'Recusar e manter o emprego atual',
        success: {
          text: 'Você prefere a estabilidade. Anos depois, vai se perguntar como seria.',
          effects: { xp: 1 },
        },
      },
    ],
  },
];
