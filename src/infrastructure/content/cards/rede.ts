import type { Card } from '@/domain/entities/Card';

export const redeCards: Card[] = [
  {
    id: 'wifi',
    levels: [1, 4],
    tag: 'Rede',
    icon: 'wifi',
    title: 'O Wi-Fi do café',
    text: 'No café perto do escritório, o Wi-Fi aberto tem mais de trinta pessoas conectadas, todas digitando senhas.',
    choices: [
      {
        text: 'Usar a VPN e seguir com o café',
        success: {
          text: 'Você trabalha em paz, como se a rede fosse só sua.',
          effects: { xp: 1 },
        },
      },
      {
        text: 'Rodar um scanner na rede “só para ver”',
        terminal: { task: 'wifi', skill: 'network' },
        success: {
          text: 'Você mapeia os aparelhos. Não toca em nada, mas a curiosidade já passou do limite.',
          effects: { moral: -1, xp: 2, skills: { network: 1 } },
        },
        failure: {
          text: 'O roteador registra o seu escaneamento e o dono do café reclama com o provedor.',
          effects: { moral: -1, heat: 1, xp: 1 },
        },
      },
      {
        text: 'Avisar o dono sobre os riscos da rede aberta',
        success: {
          text: 'Ele cria uma rede separada para clientes e agradece com um café.',
          effects: { moral: 1, reputation: 1, xp: 2 },
        },
      },
    ],
  },
];
