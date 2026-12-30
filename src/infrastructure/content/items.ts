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
  chave: { name: 'Chave de segurança física', description: '+1 em Criptografia', bonus: { crypto: 1 } },
  notebook: { name: 'Notebook novo', description: '+1 em Programação', bonus: { programming: 1 } },
  kitforense: { name: 'Kit forense', description: '+1 em Forense', bonus: { forensics: 1 } },
  laboratorio: { name: 'Laboratório de redes', description: '+1 em Redes', bonus: { network: 1 } },
  livrorisco: { name: 'Livro de gestão de riscos', description: '+1 em Governança', bonus: { governance: 1 } },
  livrolideranca: { name: 'Livro de liderança', description: '+1 em Liderança', bonus: { leadership: 1 } },
  livronegocios: { name: 'Livro de finanças', description: '+1 em Negócios', bonus: { business: 1 } },
  livropersuasao: { name: 'Livro de persuasão', description: '+1 em Eng. social', bonus: { social: 1 } },
};
