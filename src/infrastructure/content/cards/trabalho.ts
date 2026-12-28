import type { Card } from '@/domain/entities/Card';

export const trabalhoCards: Card[] = [
  {
    id: 'pclento',
    levels: [1, 2],
    tag: 'Trabalho',
    icon: 'search',
    title: 'O computador do diretor',
    text: 'O diretor comercial diz que o computador dele “virou uma carroça”. Você abre o gerenciador de tarefas e vê um processo que não deveria estar ali.',
    choices: [
      {
        text: 'Investigar a fundo e rastrear a origem',
        check: { skill: 'forensics', difficulty: 6 },
        success: {
          text: 'Era um minerador de criptomoeda instalado por um programa pirata. Você remove, documenta e ensina o diretor a evitar.',
          effects: { moral: 1, reputation: 1, xp: 3, skills: { forensics: 1 } },
        },
        failure: {
          text: 'Você passa a tarde nisso e não acha a origem. Acaba formatando a máquina.',
          effects: { xp: 1 },
        },
      },
      {
        text: 'Formatar e entregar o PC limpo',
        success: {
          text: 'Resolvido rápido. Ninguém descobre como o programa entrou.',
          effects: { credits: 100, xp: 1 },
        },
      },
    ],
  },
  {
    id: 'notebook',
    levels: [1, 3],
    tag: 'Trabalho',
    icon: 'lock',
    title: 'O notebook esquecido no ônibus',
    text: 'Um colega perdeu o notebook de trabalho num ônibus. O disco não estava criptografado.',
    choices: [
      {
        text: 'Acionar o bloqueio remoto e trocar as senhas',
        success: {
          text: 'Em dez minutos, o aparelho é inutilizado. A empresa passa a criptografar todos os discos.',
          effects: { moral: 1, reputation: 1, xp: 2 },
        },
      },
      {
        text: 'Tentar achar o aparelho pelo rastreamento',
        check: { skill: 'network', difficulty: 5 },
        success: {
          text: 'O aparelho aparece num ponto de ônibus. Você avisa a polícia e o recupera.',
          effects: { reputation: 1, xp: 3, skills: { network: 1 } },
        },
        failure: {
          text: 'O rastreamento falha. Alguém já tinha desligado o aparelho.',
          effects: { xp: 1 },
        },
      },
    ],
  },
  {
    id: 'plantao',
    levels: [2, 5],
    tag: 'Trabalho',
    icon: 'search',
    title: 'Plantão de madrugada',
    text: 'Três da manhã. O sistema de monitoramento dispara um alerta vermelho: tráfego estranho saindo do servidor de banco de dados.',
    choices: [
      {
        text: 'Levantar e investigar agora',
        terminal: { task: 'plantao', skill: 'forensics' },
        success: {
          text: 'Era uma cópia de dados em andamento. Você derruba a conexão antes do fim.',
          effects: { moral: 1, reputation: 1, xp: 3, skills: { forensics: 1 } },
        },
        failure: {
          text: 'Você olha, olha e não acha nada. De manhã, o mesmo alerta volta.',
          effects: { xp: 1 },
        },
      },
      {
        text: 'Silenciar o alerta e voltar a dormir',
        success: {
          text: 'De manhã descobrem que o alerta era real. Alguém pergunta por que ninguém respondeu.',
          effects: { reputation: -1 },
        },
      },
    ],
  },
  {
    id: 'phishint',
    levels: [3, 5],
    tag: 'Trabalho',
    icon: 'mail',
    title: 'Campanha de phishing simulado',
    text: 'A diretoria pede uma campanha de phishing simulado para testar os funcionários.',
    choices: [
      {
        text: 'Campanha educativa, com aviso e treinamento',
        success: {
          text: 'Os funcionários aprendem sem constrangimento. A taxa de cliques cai pela metade em um mês.',
          effects: { moral: 1, reputation: 1, xp: 3 },
        },
      },
      {
        text: 'Campanha realista e agressiva',
        check: { skill: 'social', difficulty: 6 },
        success: {
          text: 'Quase metade clica. O relatório assusta a diretoria e muda a política de segurança.',
          effects: { reputation: 2, xp: 4, skills: { social: 1 } },
        },
        failure: {
          text: 'O e-mail falso parece tão real que o RH recebe reclamações. A campanha é suspensa.',
          effects: { reputation: -2, xp: 2 },
        },
      },
    ],
  },
  {
    id: 'freela',
    levels: [3, 5],
    tag: 'Trabalho',
    icon: 'terminal',
    title: 'Teste de segurança para uma loja',
    text: 'Uma loja virtual pequena pede ajuda para testar a segurança do site antes da Black Friday.',
    choices: [
      {
        text: 'Fechar contrato com escopo assinado',
        success: {
          text: 'O contrato protege os dois lados. Você entrega um relatório limpo.',
          effects: { moral: 1, credits: 8000, reputation: 1, xp: 3 },
        },
      },
      {
        text: 'Fazer por fora, sem contrato, por mais dinheiro',
        success: {
          text: 'O dono paga em dinheiro. Se algo der errado, não há papel que te proteja.',
          effects: { moral: -1, credits: 11000, heat: 1, xp: 3 },
        },
      },
    ],
  },
  {
    id: 'auditoria',
    levels: [4, 5],
    tag: 'Trabalho',
    icon: 'file',
    title: 'A auditoria externa',
    text: 'Uma auditoria externa vai revisar a segurança da empresa. Seu relatório interno aponta falhas que a diretoria preferia esconder.',
    choices: [
      {
        text: 'Entregar o relatório honesto',
        success: {
          text: 'A diretoria fica incomodada, mas as falhas são corrigidas. Sua reputação sobe.',
          effects: { moral: 2, reputation: 2, xp: 3 },
        },
      },
      {
        text: 'Maquiar o relatório para agradar a diretoria',
        check: { skill: 'social', difficulty: 7 },
        success: {
          text: 'A auditoria passa. A empresa ganha tempo e continua vulnerável.',
          effects: { moral: -2, credits: 8000, heat: 1, xp: 2 },
        },
        failure: {
          text: 'O auditor percebe o remendo. A sua assinatura está em cada página.',
          effects: { moral: -2, reputation: -2, heat: 3 },
        },
      },
    ],
  },
  {
    id: 'visitante',
    levels: [1, 3],
    tag: 'Trabalho',
    icon: 'shield',
    title: 'O técnico do ar-condicionado',
    text: 'Um homem de colete diz ser técnico do ar-condicionado e pede para você abrir a sala dos servidores. Ele parece estar com pressa.',
    choices: [
      {
        text: 'Pedir identificação e confirmar com a recepção',
        success: {
          text: 'A recepção não tem nenhum chamado. Ele vai embora rápido, e alguém do time de segurança anota a placa do carro.',
          effects: { moral: 1, reputation: 1, xp: 2 },
        },
      },
      {
        text: 'Acompanhá-lo e observar tudo',
        check: { skill: 'social', difficulty: 5 },
        success: {
          text: 'Você nota que ele fotografa os racks e faz perguntas demais. Era um teste de intrusão contratado pela diretoria. Você passa.',
          effects: { reputation: 1, xp: 3, skills: { social: 1 } },
        },
        failure: {
          text: 'Ele é convincente, e você não percebe nada de estranho. Só descobre depois que foi um teste.',
          effects: { xp: 1 },
        },
      },
      {
        text: 'Deixar entrar, ele deve saber o que faz',
        success: {
          text: 'Ele passa vinte minutos sozinho. Depois, a diretoria revela que era um teste de intrusão, e você reprovou.',
          effects: { reputation: -1 },
        },
      },
    ],
  },
  {
    id: 'patch',
    levels: [2, 4],
    tag: 'Trabalho',
    icon: 'terminal',
    title: 'O patch que ninguém quer aplicar',
    text: 'Uma atualização crítica precisa ser aplicada no sistema da folha de pagamento. O gerente teme parar tudo e pede para esperar.',
    choices: [
      {
        text: 'Testar num ambiente separado e agendar com plano de volta',
        check: { skill: 'network', difficulty: 6 },
        success: {
          text: 'O teste revela um conflito e você ajusta antes de aplicar. A folha sai no horário.',
          effects: { moral: 1, reputation: 2, xp: 3 },
        },
        failure: {
          text: 'O ambiente de testes não representa a produção. Você perde o fim de semana e adia a aplicação.',
          effects: { reputation: -1, xp: 1 },
        },
      },
      {
        text: 'Aplicar direto no sábado',
        check: { skill: 'network', difficulty: 7 },
        success: {
          text: 'Tudo funciona de primeira. Ninguém nota nada na segunda.',
          effects: { credits: 800, reputation: 1, xp: 3 },
        },
        failure: {
          text: 'A folha atrasa um dia, e o financeiro vem cobrar.',
          effects: { credits: -600, reputation: -2 },
        },
      },
      {
        text: 'Esperar, como o gerente pediu',
        success: {
          text: 'Duas semanas depois, um grupo explora exatamente a falha que o patch corrigia.',
          effects: { reputation: -1, xp: 1 },
        },
      },
    ],
  },
  {
    id: 'segmenta',
    levels: [2, 5],
    tag: 'Trabalho',
    icon: 'nodes',
    title: 'Uma rede em pedaços',
    text: 'O diretor quer separar a rede da empresa em segmentos, para que um ataque num setor não alcance os outros.',
    choices: [
      {
        text: 'Projetar e executar a segmentação',
        check: { skill: 'network', difficulty: 7 },
        success: {
          text: 'O projeto sai limpo. Meses depois, um incidente fica preso no setor de marketing.',
          effects: { reputation: 2, xp: 4, skills: { network: 1 } },
        },
        failure: {
          text: 'Um setor fica sem internet por uma manhã. Você corrige, mas o susto fica.',
          effects: { credits: -800, reputation: -1, xp: 2 },
        },
      },
      {
        text: 'Contratar uma consultoria (R$ 3.000)',
        cost: 3000,
        success: {
          text: 'O projeto é entregue, e você aprende olhando por cima do ombro.',
          effects: { reputation: 1, xp: 2 },
        },
      },
      {
        text: 'Dizer que não é prioridade',
        success: {
          text: 'O assunto é engavetado. Quem sabe no próximo orçamento.',
          effects: { reputation: -1, xp: 1 },
        },
      },
    ],
  },
  {
    id: 'cacada',
    levels: [3, 5],
    tag: 'Trabalho',
    icon: 'search',
    title: 'Caça a ameaças',
    text: 'Você propõe dedicar um dia a procurar sinais de invasão nos registros que ninguém lê.',
    choices: [
      {
        text: 'Fazer a caçada completa',
        check: { skill: 'forensics', difficulty: 7 },
        success: {
          text: 'Você acha uma conta dormente usada por alguém há seis meses. A empresa fecha a brecha.',
          effects: { reputation: 2, xp: 4, skills: { forensics: 1 } },
        },
        failure: {
          text: 'Você não acha nada concreto, mas deixa um relatório de pontos a melhorar.',
          effects: { xp: 2 },
        },
      },
      {
        text: 'Deixar para outro dia',
        success: { text: 'O dia passa sem sobressaltos.', effects: { xp: 1 } },
      },
    ],
  },
  {
    id: 'time',
    levels: [3, 5],
    tag: 'Trabalho',
    icon: 'book',
    title: 'Turma de estagiários',
    text: 'Você é escalado para treinar cinco estagiários novos em segurança durante um mês.',
    choices: [
      {
        text: 'Montar um laboratório prático (R$ 500)',
        cost: 500,
        success: {
          text: 'Os estagiários atacam e defendem um ambiente de teste. Ao final, três pedem para ficar na equipe de segurança.',
          effects: { moral: 1, reputation: 2, xp: 3, skills: { social: 1 } },
        },
      },
      {
        text: 'Passar slides prontos',
        success: {
          text: 'O treinamento cumpre tabela. Ninguém reclama, ninguém se lembra.',
          effects: { xp: 1 },
        },
      },
      {
        text: 'Ensinar atalhos duvidosos',
        success: {
          text: 'Eles aprendem rápido, e logo fazem coisas que você não ensinaria numa reunião com o RH.',
          effects: { moral: -1, xp: 1 },
        },
      },
    ],
  },
];
