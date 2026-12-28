import type { Card } from '@/domain/entities/Card';

export const recepcaoBancoCards: Card[] = [
  {
    id: 'semcracha',
    levels: [1, 3],
    tag: 'Recepção',
    icon: 'key',
    title: 'O diretor sem crachá',
    text: 'Um homem de terno diz que é diretor da filial, esqueceu o crachá e está atrasado. Renan, da recepção, olha para você sem saber o que fazer.',
    choices: [
      {
        text: 'Ligar para a filial e confirmar antes de liberar',
        success: {
          text: 'A filial nunca ouviu falar dele. Quando você desliga, o homem já foi embora.',
          effects: { moral: 1, reputation: 1, xp: 2 },
        },
      },
      {
        text: 'Puxar conversa e testar a história dele',
        check: { skill: 'social', difficulty: 6 },
        success: {
          text: 'Você cita um gerente que não existe, e ele diz que são velhos amigos. Renan chama a segurança.',
          effects: { reputation: 1, xp: 3, skills: { social: 1 } },
        },
        failure: {
          text: 'Ele responde com calma e sai para “atender uma ligação”. Você fica sem saber quem era.',
          effects: { xp: 1 },
        },
      },
      {
        text: 'Liberar para não criar confusão',
        success: {
          text: 'Ele passa uma hora no prédio. No dia seguinte, faltam dois notebooks.',
          effects: { moral: -1, reputation: -1, xp: 1 },
        },
      },
    ],
  },
  {
    id: 'falsosuporte',
    levels: [1, 4],
    tag: 'Recepção',
    icon: 'chat',
    title: '“Aqui é do suporte”',
    text: 'Renan está ao telefone com alguém que diz ser do suporte e pede a senha dele para “evitar um bloqueio”. Ele cobre o aparelho e pede ajuda.',
    choices: [
      {
        text: 'Desligar e retornar pelo ramal oficial',
        success: {
          text: 'O suporte de verdade não tinha ligado para ninguém. O banco avisa todas as agências.',
          effects: { moral: 1, reputation: 1, xp: 2 },
        },
      },
      {
        text: 'Assumir a ligação e arrancar informações',
        check: { skill: 'social', difficulty: 6 },
        success: {
          text: 'Fingindo confusão, você consegue o endereço do site falso. Ele sai do ar no mesmo dia.',
          effects: { reputation: 2, xp: 3, skills: { social: 1 } },
        },
        failure: {
          text: 'O golpista percebe o jogo e desliga. Outra agência cai no golpe à tarde.',
          effects: { xp: 1 },
        },
      },
      {
        text: 'Anotar a senha que Renan já tinha dito em voz alta',
        success: {
          text: 'Você guarda o papel no bolso. Renan troca a senha só no mês seguinte.',
          effects: { moral: -2, xp: 1, item: 'senha' },
        },
      },
    ],
  },
  {
    id: 'agenda',
    levels: [3, 5],
    tag: 'Recepção',
    icon: 'money',
    title: 'A agenda da diretoria',
    text: 'Renan conta que recebeu uma oferta: R$ 4.000 pela agenda de viagens da diretoria. O contato espera resposta até sexta.',
    choices: [
      {
        text: 'Convencer Renan a denunciar',
        success: {
          text: 'A denúncia dele protege a diretoria, e o banco cria um canal para casos assim.',
          effects: { moral: 2, reputation: 1, xp: 3 },
        },
      },
      {
        text: 'Mandar uma agenda falsa e rastrear quem abre',
        check: { skill: 'forensics', difficulty: 7 },
        success: {
          text: 'O arquivo é aberto num escritório concorrente. O jurídico assume com as provas na mão.',
          effects: { reputation: 2, xp: 4, skills: { forensics: 1 } },
        },
        failure: {
          text: 'O contato desconfia do arquivo e some sem deixar pistas.',
          effects: { reputation: -1, xp: 1 },
        },
      },
      {
        text: 'Vender a agenda e dividir com Renan',
        success: {
          text: 'O dinheiro chega. Na viagem seguinte, a diretora tem o notebook roubado no hotel.',
          effects: { moral: -3, credits: 2000, heat: 2, xp: 1 },
        },
      },
    ],
  },
];

export const recepcaoClinicaCards: Card[] = [
  {
    id: 'telavirada',
    levels: [1, 3],
    tag: 'Recepção',
    icon: 'file',
    title: 'A tela virada para a fila',
    text: 'Na recepção da clínica, o monitor de Lívia fica de frente para a fila. Dá para ler o nome e o exame de cada paciente.',
    choices: [
      {
        text: 'Virar a mesa e pedir uma película de privacidade',
        success: {
          text: 'Leva dez minutos e custa quase nada. Lívia passa a bloquear a tela quando se levanta.',
          effects: { moral: 1, reputation: 1, xp: 2 },
        },
      },
      {
        text: 'Criar uma tela de chamada só com senhas numéricas',
        check: { skill: 'programming', difficulty: 5 },
        success: {
          text: 'A fila agora vê apenas números. A direção leva a ideia para as outras unidades.',
          effects: { moral: 1, reputation: 1, xp: 3, skills: { programming: 1 } },
        },
        failure: {
          text: 'O programa chama duas pessoas ao mesmo tempo e volta para a gaveta.',
          effects: { xp: 1 },
        },
      },
      {
        text: 'Fotografar a tela enquanto ninguém olha',
        success: {
          text: 'Um corretor paga pelos nomes. Os pacientes passam a receber ofertas de remédio.',
          effects: { moral: -3, credits: 700, heat: 1, xp: 1 },
        },
      },
    ],
  },
  {
    id: 'prontuario',
    levels: [2, 5],
    tag: 'Recepção',
    icon: 'mic',
    title: 'O prontuário da atriz',
    text: 'Uma atriz famosa se consultou na clínica. Um repórter oferece R$ 8.000 pelo prontuário, e Lívia descobre que alguém já tentou abri-lo.',
    choices: [
      {
        text: 'Restringir o acesso e avisar a direção',
        success: {
          text: 'Só a médica dela consegue abrir o arquivo. A história nunca chega aos jornais.',
          effects: { moral: 2, reputation: 1, xp: 3 },
        },
      },
      {
        text: 'Descobrir nos registros quem tentou abrir',
        check: { skill: 'forensics', difficulty: 6 },
        success: {
          text: 'A tentativa partiu de um computador da administração. A direção afasta o responsável.',
          effects: { moral: 1, reputation: 2, xp: 3, skills: { forensics: 1 } },
        },
        failure: {
          text: 'Todos usam a mesma conta na recepção. Os registros não provam nada.',
          effects: { xp: 1 },
        },
      },
      {
        text: 'Aceitar a oferta do repórter',
        success: {
          text: 'A manchete sai no domingo. Na segunda, a clínica chama a polícia.',
          effects: { moral: -4, credits: 8000, heat: 3, xp: 1 },
        },
      },
    ],
  },
  {
    id: 'qrcode',
    levels: [2, 4],
    tag: 'Recepção',
    icon: 'bug',
    title: 'O adesivo no balcão',
    text: 'Pacientes dizem que pagaram a consulta, mas o dinheiro não entrou. Lívia nota que o QR code do balcão é um adesivo colado sobre o original.',
    choices: [
      {
        text: 'Retirar o adesivo e avisar os pacientes e o banco',
        success: {
          text: 'O banco bloqueia a conta a tempo de devolver parte do dinheiro.',
          effects: { moral: 2, reputation: 1, xp: 2 },
        },
      },
      {
        text: 'Analisar a página falsa antes de retirar',
        check: { skill: 'programming', difficulty: 6 },
        success: {
          text: 'O código da página aponta para outros nove comércios. Todos são avisados.',
          effects: { moral: 1, reputation: 2, xp: 4, skills: { programming: 1 } },
        },
        failure: {
          text: 'Enquanto você analisa, mais dois pacientes pagam ao golpista.',
          effects: { reputation: -1, xp: 1 },
        },
      },
      {
        text: 'Trocar pelo seu próprio QR code',
        success: {
          text: 'Os pagamentos do dia caem na sua conta, que está no seu nome.',
          effects: { moral: -4, credits: 1800, heat: 4, xp: 1 },
        },
      },
    ],
  },
];
