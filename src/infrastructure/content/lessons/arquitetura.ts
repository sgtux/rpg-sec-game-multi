import type { Lesson } from '@/domain/entities/Lesson';

export const arquiteturaLessons: Record<string, Lesson> = {
  picoloja: {
    concept: 'Gargalo',
    pillar: 'identify',
    text: 'Um sistema aguenta o que aguenta a sua parte mais lenta. Antes de comprar servidores, siga o pedido até o fim e compare cada etapa com o pico. Quando muita gente lê a mesma coisa, o cache alivia o banco.',
    best: [0],
    others: 'Só aumentar os servidores manda mais pedidos para um banco que já estava no limite. Refazer o sistema pode ser bom um dia, mas não na semana do pico.',
    source: 'sobrecarga',
    review: {
      question: 'O banco está no limite, e quase todos leem as mesmas páginas. O que ajuda mais?',
      options: ['Guardar essas páginas em cache', 'Dobrar os servidores do site', 'Aumentar a velocidade da internet'],
    },
  },
  picoinscricao: {
    concept: 'Fila para absorver picos',
    pillar: 'protect',
    text: 'Nem tudo precisa terminar na hora. A fila recebe os pedidos no ritmo em que chegam e os entrega no ritmo que o banco aguenta. Em troca, a pessoa espera, e por isso precisa de um aviso claro.',
    best: [0],
    others: 'O cache só ajuda no que se repete, e cada inscrição é nova. Um banco dimensionado para dez minutos de pico fica parado no resto do ano.',
    source: 'sobrecarga',
    review: {
      question: 'O que se ganha e o que se perde com uma fila?',
      options: ['Nenhum pedido se perde, mas a resposta demora mais', 'Tudo fica mais rápido, sem desvantagem', 'O banco deixa de ser necessário'],
    },
  },
  picopagamento: {
    concept: 'Redundância',
    pillar: 'recover',
    text: 'Faça a conta com uma máquina a menos: se o pico pede três servidores, tenha quatro. É a regra “N+1”. Sem folga, a queda de um sobrecarrega os outros, que caem em seguida.',
    best: [0],
    others: 'Um servidor único, por mais potente que seja, é um ponto único de falha. Folga demais também é erro: paga-se o mês inteiro pelo que quase nunca se usa.',
    source: 'cascata',
    review: {
      question: 'O pico exige três servidores, e um pode cair. Quantos ter?',
      options: ['Quatro', 'Três', 'Um, bem mais potente'],
    },
  },
  picorobos: {
    concept: 'Tráfego legítimo e abusivo',
    pillar: 'protect',
    text: 'Antes de crescer, descubra quem está chegando. Barrar robôs na entrada, pelo comportamento e com limite por visitante, custa menos do que atendê-los. Acompanhe também quantos clientes de verdade foram barrados.',
    best: [0],
    others: 'Crescer para atender robôs é pagar pelo ataque. Bloquear países inteiros é um filtro grosseiro: deixa passar os robôs locais e barra clientes em viagem.',
    source: 'sobrecarga',
    review: {
      question: 'Um pico de acesso não gera nenhuma venda. Qual é o primeiro passo?',
      options: ['Descobrir se são pessoas ou robôs', 'Contratar mais servidores', 'Comemorar a divulgação'],
    },
  },
};
