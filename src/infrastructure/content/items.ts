import type { Item, ItemId } from '@/domain/entities/Item';

export const items: Record<ItemId, Item> = {
  acesso: {
    name: 'Acesso secreto',
    description: '+1 em Programação e Redes',
    bonus: { programming: 1, network: 1 },
  },
  senha: { name: 'Senha anotada', description: 'Uma memória incômoda', bonus: {} },
  contato: { name: 'Contato anônimo', description: '+1 em Eng. social', bonus: { social: 1 } },
  cert: { name: 'Certificação de redes', description: '+1 em Redes', bonus: { network: 1 } },
  sindicato: {
    name: 'Selo do grupo',
    description: '+1 em Programação e Criptografia',
    bonus: { programming: 1, crypto: 1 },
  },
};
