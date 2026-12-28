import type { Card } from '@/domain/entities/Card';

export const dilemaCards: Card[] = [
  {
    id: 'postit',
    levels: [1, 2],
    tag: 'Dilema',
    icon: 'key',
    title: 'A senha no post-it',
    text: 'No monitor da colega do financeiro, um post-it amarelo traz a senha do servidor de pagamentos, escrita à mão.',
    choices: [
      {
        text: 'Avisar a colega e sugerir um gerenciador de senhas',
        success: {
          text: 'Ela agradece e instala o gerenciador na mesma tarde. Seu nome chega até o chefe da TI.',
          effects: { moral: 1, reputation: 1, xp: 2, skills: { social: 1 } },
        },
      },
      {
        text: 'Anotar a senha “só por garantia”',
        success: {
          text: 'Você guarda a senha. Nada acontece, por enquanto.',
          effects: { moral: -1, xp: 1, item: 'senha' },
        },
      },
      {
        text: 'Fingir que não viu',
        success: {
          text: 'O post-it continua lá. Na semana seguinte, outra pessoa também o viu.',
          effects: { xp: 1 },
        },
      },
    ],
  },
  {
    id: 'falha',
    levels: [2, 4],
    tag: 'Dilema',
    icon: 'bug',
    title: 'Salários à vista',
    text: 'Você descobre uma falha no sistema de ponto da empresa: qualquer funcionário consegue ver o salário dos outros.',
    choices: [
      {
        text: 'Avisar o seu chefe imediatamente',
        success: {
          text: 'A falha é corrigida em dois dias. Você recebe um bônus e um elogio.',
          effects: { moral: 2, credits: 800, reputation: 1, xp: 3 },
        },
      },
      {
        text: 'Guardar a falha para uso futuro',
        success: {
          text: 'Você anota como explorar a falha. Quem sabe um dia seja útil.',
          effects: { moral: -1, xp: 1, item: 'acesso' },
        },
      },
      {
        text: 'Explorar para ver o que há lá dentro',
        check: { skill: 'programming', difficulty: 6 },
        success: {
          text: 'Você entra, olha e sai sem deixar rastro. Mas viu coisas que não devia.',
          effects: { moral: -2, credits: 1000, heat: 1, xp: 2, skills: { programming: 1 } },
        },
        failure: {
          text: 'O log registra seu IP interno e o horário. Alguém vai querer conversar.',
          effects: { moral: -2, heat: 3 },
        },
      },
    ],
  },
  {
    id: 'hash',
    levels: [3, 5],
    tag: 'Dilema',
    icon: 'lock',
    title: 'Hashes vazados',
    text: 'Num arquivo vazado você encontra milhares de hashes de senhas de uma rede social conhecida.',
    choices: [
      {
        text: 'Usar para fortalecer a política de senhas',
        check: { skill: 'crypto', difficulty: 6 },
        success: {
          text: 'Você mostra à empresa quantas senhas fracas ainda existem. A política muda.',
          effects: { moral: 1, reputation: 1, xp: 3, skills: { crypto: 1 } },
        },
        failure: { text: 'A análise não chega a lugar nenhum.', effects: { xp: 1 } },
      },
      {
        text: 'Quebrar senhas de contas reais',
        check: { skill: 'crypto', difficulty: 7 },
        success: {
          text: 'Você consegue abrir centenas de contas. Algumas guardavam fotos de famílias inteiras.',
          effects: { moral: -3, credits: 6000, heat: 1, xp: 2, skills: { crypto: 1 } },
        },
        failure: {
          text: 'O servidor que você usou é monitorado e mandou um alerta.',
          effects: { moral: -3, heat: 2 },
        },
      },
    ],
  },
  {
    id: 'vazamento',
    levels: [4, 5],
    tag: 'Dilema',
    icon: 'server',
    title: 'Banco de dados aberto',
    text: 'Você encontra um banco de dados aberto na internet, com nome, CPF e endereço de milhares de clientes de uma loja.',
    choices: [
      {
        text: 'Avisar a loja e os órgãos de proteção de dados',
        success: {
          text: 'A loja fecha o acesso em duas horas. Os clientes nem chegam a saber.',
          effects: { moral: 3, reputation: 2, xp: 4 },
        },
      },
      {
        text: 'Publicar para pressionar a empresa a agir',
        success: {
          text: 'A empresa corrige, mas os dados ficam à vista de qualquer um por algumas horas.',
          effects: { moral: -1, reputation: 1, heat: 2, xp: 3 },
        },
      },
      {
        text: 'Copiar a base e vender no fórum',
        success: {
          text: 'O dinheiro entra. Semanas depois, golpistas ligam para milhares de pessoas com os dados completos.',
          effects: { moral: -5, credits: 20000, heat: 3, xp: 2 },
        },
      },
    ],
  },
  {
    id: 'usb',
    levels: [1, 3],
    tag: 'Dilema',
    icon: 'usb',
    title: 'Pendrive no estacionamento',
    text: 'Você encontra um pendrive no estacionamento da empresa, com uma etiqueta escrita “Folha de pagamento”.',
    choices: [
      {
        text: 'Entregar ao time de segurança sem plugar',
        success: {
          text: 'Eles analisam o aparelho e confirmam: era um ataque de isca. O aviso interno cita o seu nome.',
          effects: { moral: 1, reputation: 1, xp: 2 },
        },
      },
      {
        text: 'Plugar numa máquina isolada para analisar',
        check: { skill: 'forensics', difficulty: 5 },
        success: {
          text: 'Havia um programa espião esperando alguém curioso. Você documenta tudo e a empresa faz um alerta geral.',
          effects: { reputation: 1, xp: 3, skills: { forensics: 1 } },
        },
        failure: {
          text: 'A máquina isolada trava e precisa ser formatada. Você fica sem entender o que havia ali.',
          effects: { credits: -450, xp: 1 },
        },
      },
      {
        text: 'Plugar no seu computador de trabalho',
        success: {
          text: 'O pendrive instala um programa espião. Você passa três dias limpando a bagunça.',
          effects: { credits: -600, reputation: -1, xp: 1 },
        },
      },
    ],
  },
  {
    id: 'colega',
    levels: [2, 4],
    tag: 'Dilema',
    icon: 'chat',
    title: 'O colega que vende dados',
    text: 'Você descobre que um colega vende dados de clientes a um corretor, e ele percebe que você sabe.',
    choices: [
      {
        text: 'Reportar ao time de segurança',
        success: {
          text: 'A investigação confirma o esquema. Você evita um vazamento bem maior.',
          effects: { moral: 2, reputation: 2, xp: 3 },
        },
      },
      {
        text: 'Conversar com ele primeiro',
        check: { skill: 'social', difficulty: 6 },
        success: {
          text: 'Ele devolve o que pôde, pede demissão e some.',
          effects: { moral: 1, reputation: 1, xp: 3 },
        },
        failure: {
          text: 'Ele nega tudo e apaga as provas antes de você falar com alguém.',
          effects: { heat: 1, xp: 1 },
        },
      },
      {
        text: 'Pedir uma parte do lucro',
        success: {
          text: 'Ele topa na hora. Meses depois, mil famílias recebem ligações de golpistas.',
          effects: { moral: -3, credits: 5000, heat: 2, xp: 1 },
        },
      },
    ],
  },
  {
    id: 'doisfatores',
    levels: [2, 5],
    tag: 'Dilema',
    icon: 'key',
    title: 'Autenticação em dois fatores',
    text: 'A diretoria acha o segundo fator de autenticação um incômodo e quer retirá-lo do sistema.',
    choices: [
      {
        text: 'Defender o segundo fator com dados e exemplos',
        check: { skill: 'social', difficulty: 6 },
        success: {
          text: 'Você mostra quantas tentativas de invasão foram barradas só por isso. A diretoria recua.',
          effects: { moral: 1, reputation: 2, xp: 3 },
        },
        failure: {
          text: 'A reunião termina sem decisão. Por enquanto o segundo fator continua.',
          effects: { reputation: -1, xp: 1 },
        },
      },
      {
        text: 'Ceder e retirar',
        success: {
          text: 'Um mês depois, a conta do diretor financeiro é invadida.',
          effects: { moral: -1, reputation: -1, xp: 1 },
        },
      },
    ],
  },
  {
    id: 'divulgacao',
    levels: [3, 5],
    tag: 'Dilema',
    icon: 'bug',
    title: 'Falha num software popular',
    text: 'Você acha uma falha grave num software usado por milhões de pessoas. O fabricante nunca responde a pesquisadores.',
    choices: [
      {
        text: 'Enviar o relatório e esperar 90 dias antes de divulgar',
        success: {
          text: 'O fabricante corrige no último mês. Seu relatório vira referência para outros pesquisadores.',
          effects: { moral: 2, reputation: 2, xp: 3 },
        },
      },
      {
        text: 'Divulgar publicamente agora',
        success: {
          text: 'Todo mundo corre para se proteger, mas alguns atacantes também correm.',
          effects: { moral: -1, reputation: 1, heat: 1, xp: 3 },
        },
      },
      {
        text: 'Vender a falha a um corretor',
        success: {
          text: 'O dinheiro entra na hora. A falha aparece em ataques a hospitais e escolas.',
          effects: { moral: -4, credits: 200000, heat: 2, xp: 1 },
        },
      },
    ],
  },
  {
    id: 'semaforo',
    levels: [3, 5],
    tag: 'Dilema',
    icon: 'nodes',
    title: 'O painel dos semáforos',
    text: 'Você acha na internet o painel de controle dos semáforos de uma cidade, ainda com a senha padrão de fábrica.',
    choices: [
      {
        text: 'Avisar a prefeitura e a polícia',
        success: {
          text: 'A senha é trocada no mesmo dia. A prefeitura agradece em nota oficial.',
          effects: { moral: 3, reputation: 2, xp: 4 },
        },
      },
      {
        text: 'Mexer nos semáforos para ver se funciona',
        check: { skill: 'programming', difficulty: 5 },
        success: {
          text: 'Você causa um congestionamento enorme. Ninguém se machuca, mas poderia.',
          effects: { moral: -2, heat: 2, xp: 1 },
        },
        failure: {
          text: 'O acesso é rastreado e a polícia chega rápido.',
          effects: { moral: -3, heat: 4 },
        },
      },
      {
        text: 'Ignorar',
        success: {
          text: 'Você deixa passar. A senha continua a mesma.',
          effects: { moral: -1, xp: 1 },
        },
      },
    ],
  },
  {
    id: 'zeroday',
    levels: [4, 5],
    tag: 'Dilema',
    icon: 'skull',
    title: 'Falha desconhecida em hospitais',
    text: 'Você descobre uma falha ainda desconhecida num sistema usado por centenas de hospitais.',
    choices: [
      {
        text: 'Reportar ao fabricante e à agência de segurança',
        success: {
          text: 'A correção sai em semanas. Ninguém sabe o que foi evitado, e é assim que deve ser.',
          effects: { moral: 3, reputation: 2, xp: 4 },
        },
      },
      {
        text: 'Guardar a falha para uso próprio',
        success: {
          text: 'Você anota tudo. Agora carrega um segredo que pode custar caro.',
          effects: { moral: -2, heat: 1, xp: 2, item: 'acesso' },
        },
      },
      {
        text: 'Vender a falha',
        success: {
          text: 'A falha é usada num ataque que paralisa um hospital por dois dias.',
          effects: { moral: -5, credits: 150000, heat: 3, xp: 2 },
        },
      },
    ],
  },
];
