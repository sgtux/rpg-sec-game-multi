import type { Lesson } from '@/domain/entities/Lesson';

/** Recepções e portarias do banco e da clínica. */
export const empresasLessons: Record<string, Lesson> = {
  semcracha: {
    concept: 'Pretexto de autoridade',
    pillar: 'protect',
    text: 'Fingir ser alguém importante e apressado é um golpe clássico. A defesa é uma regra que vale para todos, inclusive para a diretoria, e que protege quem está na recepção.',
    best: [0],
    others: 'Testar a história pode funcionar, mas depende de talento. Confirmar por um canal conhecido funciona sempre. Liberar troca um constrangimento por um furto.',
    source: 'cartilha',
    review: {
      question: 'Por que o golpista finge ser um diretor atrasado?',
      options: ['Para que a pressa e a autoridade façam você pular a regra', 'Porque diretores não usam crachá', 'Para conseguir uma vaga no estacionamento'],
    },
  },
  falsosuporte: {
    concept: 'Golpe do falso suporte',
    pillar: 'protect',
    text: 'Suporte de verdade nunca precisa da sua senha. Na dúvida, desligue e ligue você mesmo para o número oficial, nunca para o que a pessoa informou.',
    best: [0],
    others: 'Enrolar o golpista pode render pistas, mas arrisca dizer mais do que devia. Se a senha já foi dita em voz alta, troque-a na hora.',
    source: 'cartilha',
    review: {
      question: 'Alguém do “suporte” pede a sua senha por telefone. O que fazer?',
      options: ['Desligar e retornar pelo número oficial', 'Informar só metade da senha', 'Pedir o número dele e ligar de volta'],
    },
  },
  agenda: {
    concept: 'Informação que parece inofensiva',
    pillar: 'identify',
    text: 'Uma agenda de viagens diz quando a casa está vazia e quando um e-mail falso “do diretor” vai colar. Classificar informações ajuda a perceber o valor do que parece banal.',
    best: [0],
    others: 'Uma isca rastreada pode ajudar, desde que o jurídico autorize. Vender expõe pessoas a golpes e a risco físico.',
    source: 'cis',
    review: {
      question: 'Por que a agenda da diretoria é uma informação sensível?',
      options: ['Porque ajuda a planejar golpes e ataques', 'Porque ocupa espaço no servidor', 'Ela não é sensível'],
    },
  },
  telavirada: {
    concept: 'Dados pessoais sensíveis',
    pillar: 'protect',
    text: 'Pela LGPD, dado de saúde é sensível e pede cuidado maior. Nem todo vazamento é digital: tela virada, papel na mesa e conversa no elevador também expõem.',
    best: [0, 1],
    others: 'Película e senhas numéricas se completam. Fotografar a tela para vender é crime contra cada paciente da fila.',
    source: 'lgpd',
    review: {
      question: 'Qual destes é um dado sensível segundo a LGPD?',
      options: ['Resultado de um exame médico', 'Nome da empresa', 'Horário de funcionamento'],
    },
  },
  prontuario: {
    concept: 'Trilha de auditoria',
    pillar: 'detect',
    text: 'Só quem cuida do paciente deve abrir o prontuário, e cada acesso precisa ficar registrado. O registro inibe a curiosidade e mostra quem tentou.',
    best: [0, 1],
    others: 'Restringir vem primeiro; investigar vem em seguida. Vender o prontuário viola o sigilo e destrói a confiança na clínica.',
    source: 'lgpd',
    review: {
      question: 'Para que serve registrar cada acesso a um prontuário?',
      options: ['Para saber quem viu e inibir acessos indevidos', 'Para deixar o sistema mais lento', 'Para cobrar por consulta'],
    },
  },
  qrcode: {
    concept: 'Golpe do QR code',
    pillar: 'respond',
    text: 'Um adesivo por cima do original desvia pagamentos sem invadir nada. Confira o nome do recebedor antes de confirmar e, se cair no golpe, avise o banco logo e peça a devolução pelo Pix.',
    best: [0],
    others: 'Analisar a página ajuda na investigação, mas enquanto o adesivo está lá mais gente perde dinheiro. Colocar o seu é estelionato.',
    source: 'pix',
    review: {
      question: 'Como perceber um QR code trocado antes de pagar?',
      options: ['Conferindo o nome do recebedor na tela', 'Vendo se o adesivo é colorido', 'Pagando um valor menor'],
    },
  },
  cameras: {
    concept: 'Dispositivos conectados',
    pillar: 'protect',
    text: 'Câmeras, fechaduras e sensores são computadores. Troque a senha de fábrica, atualize, coloque numa rede separada e não deixe o painel aberto para a internet.',
    best: [0, 1],
    others: 'Resolver tudo é o ideal; trocar a senha já e abrir um chamado também é boa prática. Guardar o endereço para “olhar de casa” é acesso indevido.',
    source: 'cis',
    review: {
      question: 'Onde colocar as câmeras de segurança na rede?',
      options: ['Numa rede separada, sem acesso direto da internet', 'Na mesma rede do cofre digital', 'Na rede de visitantes'],
    },
  },
  carona: {
    concept: 'Carona no acesso',
    pillar: 'protect',
    text: 'Seguir alguém pela porta usa a gentileza como chave. Oferecer ajuda e acompanhar até a recepção resolve sem acusar ninguém.',
    best: [0],
    others: 'Seguir de longe deixa a pessoa solta no prédio. Ignorar ensina a todos que a catraca é só decoração.',
    source: 'cartilha',
    review: {
      question: 'Como agir ao ver alguém entrar sem passar o crachá?',
      options: ['Oferecer ajuda e acompanhar até a recepção', 'Fingir que não viu', 'Gritar no corredor'],
    },
  },
  cartaoclonado: {
    concept: 'Correlação de eventos',
    pillar: 'detect',
    text: 'Um registro sozinho diz pouco; dois juntos contam a história. O mesmo cartão em dois lugares num minuto é uma “viagem impossível”, sinal usado também em logins.',
    best: [0, 2],
    others: 'Bloquear contém na hora, e cruzar os dados explica. Trocar todos os cartões é bom, mas é projeto, não resposta imediata.',
    source: 'attack',
    review: {
      question: 'O que é uma “viagem impossível” num registro de acesso?',
      options: ['A mesma credencial em lugares distantes em pouco tempo', 'Um acesso feito no feriado', 'Um usuário que viaja muito'],
    },
  },
  salaservidor: {
    concept: 'A causa por trás da regra quebrada',
    pillar: 'protect',
    text: 'A porta estava aberta porque a sala esquentava. Quando as pessoas contornam um controle, quase sempre há um problema real que ninguém resolveu.',
    best: [0, 1],
    others: 'Fechar e consertar resolve a causa; verificar o servidor descarta o pior. Criar um acesso para si é invasão.',
    source: 'cis',
    review: {
      question: 'Funcionários vivem contornando uma regra de segurança. O que fazer?',
      options: ['Descobrir qual problema a regra está causando', 'Só aumentar a punição', 'Eliminar todas as regras'],
    },
  },
  lixo: {
    concept: 'Descarte seguro',
    pillar: 'protect',
    text: 'O cuidado com o dado vai até o descarte: fragmentar papel, apagar discos de forma segura e registrar quando. Papel com dados pessoais também está sob a LGPD.',
    best: [0, 1],
    others: 'Recolher e mudar o processo evita que se repita; avisar os pacientes respeita quem foi exposto. Vender os exames é crime.',
    source: 'lgpd',
    review: {
      question: 'A LGPD vale para documentos em papel?',
      options: ['Sim, vale para dados pessoais em qualquer meio', 'Não, só para dados digitais', 'Só para empresas de tecnologia'],
    },
  },
  aparelho: {
    concept: 'Dispositivo não autorizado',
    pillar: 'detect',
    text: 'Uma caixinha escondida pode abrir a rede para alguém de fora. Tenha um inventário do que pode se conectar e bloqueie o resto na tomada de rede.',
    best: [0, 1],
    others: 'Observar o tráfego antes de desligar rende pistas, se você souber conter o risco. Senão, desligue, preserve e chame a perícia. Usar o aparelho é espionagem.',
    source: 'forense',
    review: {
      question: 'Como descobrir rápido que um aparelho estranho entrou na rede?',
      options: ['Mantendo um inventário e comparando com o que está conectado', 'Esperando a rede ficar lenta', 'Perguntando no grupo da empresa'],
    },
  },
};
