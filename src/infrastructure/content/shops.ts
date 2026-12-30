import type { Product, Shop } from '@/domain/entities/Shop';

export const products: Record<string, Product> = {
  agua: { name: 'Água', description: 'Simples e barata.', price: 4, effects: { energy: 1 } },
  refrigerante: { name: 'Refrigerante', description: 'Gelado, na garrafa de vidro.', price: 8, effects: { energy: 1 } },
  cachorroquente: { name: 'Cachorro-quente', description: 'Completo, com batata palha.', price: 18, effects: { energy: 3 } },
  pastel: { name: 'Pastel com caldo de cana', description: 'De feira, crocante.', price: 22, effects: { energy: 3 } },
  marmita: { name: 'Marmita', description: 'Arroz, feijão, salada e frango.', price: 28, effects: { energy: 5 } },

  cafe: { name: 'Café expresso', description: 'Ajuda a se concentrar no próximo teste.', price: 7, effects: { focus: 1 } },
  paodequeijo: { name: 'Pão de queijo', description: 'Saiu agora do forno.', price: 9, effects: { energy: 2 } },
  bolo: { name: 'Fatia de bolo', description: 'De cenoura, com chocolate.', price: 14, effects: { energy: 2 } },
  almoco: { name: 'Almoço completo', description: 'Uma hora longe da tela.', price: 42, effects: { energy: 5, focus: 1 } },
  lanchedotime: {
    name: 'Lanche para a equipe', description: 'Pizza e refrigerante para quem ficou até tarde com você.',
    price: 260, effects: { energy: 3, reputation: 1 },
  },
  doacao: {
    name: 'Refeição solidária', description: 'O café entrega cinco refeições a quem precisa.',
    price: 150, effects: { moral: 1 },
  },

  energetico: { name: 'Energético', description: 'Muita cafeína. Bom para a noite, ruim para o sono.', price: 14, effects: { focus: 2, energy: -1 } },
  salgadinho: { name: 'Salgadinho', description: 'Pacote grande.', price: 12, effects: { energy: 2 } },
  batata: { name: 'Batata frita com queijo', description: 'Para dividir, ou não.', price: 26, effects: { energy: 4 } },
  milkshake: { name: 'Milk-shake', description: 'De morango, com canudo de papel.', price: 19, effects: { energy: 2, focus: 1 } },
  fichas: { name: 'Fichas para jogar', description: 'Meia hora sem pensar em trabalho.', price: 30, effects: { energy: 4 } },

  praia: {
    name: 'Fim de semana na praia', description: 'Celular desligado, com alguém cobrindo o plantão.',
    price: 2400, effects: { energy: 10, focus: 1 },
  },
  conferencia: {
    name: 'Ingresso para conferência', description: 'Palestras, contatos e muito café de corredor.',
    price: 3500, effects: { reputation: 1, focus: 1 },
  },
  bolsa: {
    name: 'Bolsa de estudos', description: 'Paga um curso para quem está começando na área.',
    price: 8000, effects: { moral: 1, reputation: 1 },
  },
  mentoria: {
    name: 'Mentoria executiva', description: 'Um mês de conversas com quem já foi CISO.',
    price: 15000, effects: { skills: { leadership: 1 } },
  },
  cursofinancas: {
    name: 'Curso de finanças para executivos', description: 'Do orçamento ao retorno, com casos reais.',
    price: 15000, effects: { skills: { business: 1 } },
  },

  chave: {
    name: 'Chave de segurança física', description: 'Segundo fator que resiste a phishing. Compre duas: uma fica guardada.',
    price: 380, effects: { item: 'chave' },
  },
  livrorisco: {
    name: 'Livro de gestão de riscos', description: 'Como comparar riscos e justificar escolhas.',
    price: 180, effects: { item: 'livrorisco' },
  },
  livrolideranca: {
    name: 'Livro de liderança', description: 'Conversas difíceis, retorno e formação de equipes.',
    price: 160, effects: { item: 'livrolideranca' },
  },
  livronegocios: {
    name: 'Livro de finanças', description: 'Orçamento e retorno para quem não é da área.',
    price: 170, effects: { item: 'livronegocios' },
  },
  livropersuasao: {
    name: 'Livro de persuasão', description: 'Entender como as pessoas decidem, e como são enganadas.',
    price: 90, effects: { item: 'livropersuasao' },
  },
  laboratorio: {
    name: 'Laboratório de redes', description: 'Roteador e switch usados para montar e quebrar em casa.',
    price: 1200, effects: { item: 'laboratorio' },
  },
  kitforense: {
    name: 'Kit forense', description: 'Bloqueador de escrita e discos para copiar provas sem alterá-las.',
    price: 1800, effects: { item: 'kitforense' },
  },
  notebook: {
    name: 'Notebook novo', description: 'Roda três máquinas virtuais sem reclamar.',
    price: 5200, effects: { item: 'notebook' },
  },
};

export const shops: Record<string, Shop> = {
  carrinho: {
    name: 'Carrinho do Seu Jorge',
    greeting: 'Opa! Saiu cachorro-quente agora. Vai querer?',
    productIds: ['agua', 'refrigerante', 'cachorroquente', 'pastel', 'marmita'],
  },
  cafe: {
    name: 'Café',
    greeting: 'Oi! O pão de queijo acabou de sair.',
    productIds: ['agua', 'cafe', 'paodequeijo', 'bolo', 'almoco', 'lanchedotime', 'doacao'],
  },
  fliperama: {
    name: 'Lanchonete do fliperama',
    greeting: 'Ficha ou lanche? Dica: compre os dois.',
    productIds: ['refrigerante', 'energetico', 'salgadinho', 'batata', 'milkshake', 'fichas'],
  },
  tecnologia: {
    name: 'Livros, cursos e equipamentos',
    greeting: 'Livro e equipamento você compra uma vez só, e o bônus fica com você.',
    productIds: ['livropersuasao', 'livrolideranca', 'livronegocios', 'livrorisco', 'chave', 'laboratorio', 'kitforense', 'notebook', 'praia', 'conferencia', 'bolsa', 'mentoria', 'cursofinancas'],
  },
};
