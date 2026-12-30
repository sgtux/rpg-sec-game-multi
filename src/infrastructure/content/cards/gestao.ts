import type { Card } from '@/domain/entities/Card';

/** Beatriz, do jurídico: privacidade, contratos e políticas. */
export const juridicoCards: Card[] = [
  {
    id: 'matriz',
    levels: [3, 6],
    tag: 'Riscos',
    icon: 'nodes',
    title: 'A lista de tudo que preocupa',
    text: 'Beatriz, do jurídico, reuniu os medos de cada setor numa lista enorme. Ela quer saber quais são graves de verdade e o que fazer com cada um.',
    choices: [
      {
        text: 'Montar a matriz de riscos',
        exercise: 'matriz',
        success: {
          text: 'A lista vira uma página. Pela primeira vez, todos discutem os mesmos riscos na mesma ordem.',
          effects: { reputation: 1, xp: 5, skills: { governance: 1 } },
        },
        failure: {
          text: 'A matriz sai confusa e volta com perguntas. Beatriz marca outra conversa.',
          effects: { xp: 2 },
        },
      },
      {
        text: 'Dizer que tudo é prioridade máxima',
        success: {
          text: 'Com tudo no topo, cada setor cuida do que já queria. Nada muda.',
          effects: { reputation: -1, xp: 1 },
        },
      },
    ],
  },
  {
    id: 'lgpdincidente',
    levels: [4, 8],
    tag: 'Privacidade',
    icon: 'file',
    title: 'Três dias úteis',
    text: 'Uma planilha com CPF e dados de saúde de clientes ficou aberta na internet. Beatriz pergunta: precisamos avisar alguém? Há quem prefira esperar para “ter certeza de tudo”.',
    choices: [
      {
        text: 'Avaliar o risco, comunicar no prazo e completar depois',
        check: { skill: 'governance', difficulty: 7 },
        success: {
          text: 'A comunicação sai no segundo dia, com o que já se sabe. Os clientes recebem orientação clara.',
          effects: { moral: 2, reputation: 2, xp: 5, skills: { governance: 1 } },
        },
        failure: {
          text: 'O aviso sai no prazo, mas incompleto e confuso. Beatriz passa a semana respondendo dúvidas.',
          effects: { moral: 1, xp: 2 },
        },
      },
      {
        text: 'Esperar a investigação terminar para avisar',
        success: {
          text: 'A investigação leva um mês. Os clientes descobrem antes, por golpes que usam os dados deles.',
          effects: { moral: -1, reputation: -2, xp: 1 },
        },
      },
      {
        text: 'Fechar o acesso e não contar a ninguém',
        success: {
          text: 'O arquivo some, o registro também. Meses depois, um cliente mostra a cópia que encontrou.',
          effects: { moral: -3, reputation: -2, xp: 1 },
        },
      },
    ],
  },
  {
    id: 'retencao',
    levels: [3, 6],
    tag: 'Privacidade',
    icon: 'server',
    title: 'Dados que ninguém apaga',
    text: 'O banco de clientes guarda cópias de documentos de quem cancelou há doze anos. “Vai que um dia a gente precisa”, dizem no comercial.',
    choices: [
      {
        text: 'Definir prazos por tipo de dado e descartar o resto',
        check: { skill: 'governance', difficulty: 6 },
        success: {
          text: 'Um terço do banco vai embora. O que sobra tem dono, motivo e data para sair.',
          effects: { moral: 1, reputation: 1, xp: 4, skills: { governance: 1 } },
        },
        failure: {
          text: 'O comercial trava a discussão. Só os documentos mais antigos são apagados.',
          effects: { xp: 2 },
        },
      },
      {
        text: 'Criptografar tudo e manter',
        success: {
          text: 'Os dados ficam mais protegidos, mas continuam lá, sem motivo para existir.',
          effects: { xp: 2 },
        },
      },
      {
        text: 'Apagar tudo hoje, sem consultar ninguém',
        success: {
          text: 'Notas fiscais que a lei manda guardar vão junto. O contador não acha graça.',
          effects: { reputation: -1, xp: 1 },
        },
      },
    ],
  },
  {
    id: 'terceiro',
    levels: [5, 8],
    tag: 'Fornecedores',
    icon: 'key',
    title: 'O contrato já está na mesa',
    text: 'A empresa vai entregar a folha de pagamento a um fornecedor novo. O contrato tem quarenta páginas e nenhuma fala de segurança. A assinatura é amanhã.',
    choices: [
      {
        text: 'Avaliar o fornecedor e exigir cláusulas de segurança',
        check: { skill: 'governance', difficulty: 8 },
        success: {
          text: 'Entram prazo para avisar incidentes, direito de auditoria e devolução dos dados no fim do contrato.',
          effects: { reputation: 2, xp: 5, skills: { governance: 1 } },
        },
        failure: {
          text: 'O fornecedor aceita só metade das cláusulas. É melhor do que nada.',
          effects: { xp: 3 },
        },
      },
      {
        text: 'Confiar no selo de certificação que ele mostrou',
        success: {
          text: 'O selo era de outra unidade, em outro país. Ninguém tinha conferido o escopo.',
          effects: { reputation: -1, xp: 2 },
        },
      },
      {
        text: 'Vetar o contrato sem explicar',
        success: {
          text: 'O RH contrata assim mesmo, e para de convidar a segurança para as reuniões.',
          effects: { reputation: -1, xp: 1 },
        },
      },
    ],
  },
  {
    id: 'politica',
    levels: [4, 7],
    tag: 'Políticas',
    icon: 'book',
    title: 'A política que ninguém leu',
    text: 'A política de segurança tem 94 páginas, foi copiada de outra empresa e proíbe até disquetes. Beatriz pede uma versão que as pessoas consigam cumprir.',
    choices: [
      {
        text: 'Escrever duas páginas com quem precisa cumprir',
        check: { skill: 'leadership', difficulty: 7 },
        success: {
          text: 'As regras cabem numa conversa, e cada uma tem um motivo. As exceções passam a ser pedidas, e não escondidas.',
          effects: { reputation: 1, xp: 4, skills: { leadership: 1 } },
        },
        failure: {
          text: 'Cada setor quer incluir uma regra sua. O texto volta a crescer.',
          effects: { xp: 2 },
        },
      },
      {
        text: 'Manter as 94 páginas e exigir assinatura',
        success: {
          text: 'Todos assinam no mesmo dia. Ninguém leu, e os incidentes continuam iguais.',
          effects: { xp: 1 },
        },
      },
    ],
  },
  {
    id: 'iacorporativa',
    levels: [4, 8],
    tag: 'Governança de IA',
    icon: 'chat',
    title: 'A planilha no chatbot',
    text: 'Para ganhar tempo, um analista colou a lista de clientes num chatbot público de inteligência artificial. Metade da empresa faz o mesmo.',
    choices: [
      {
        text: 'Oferecer uma ferramenta aprovada, com regras claras',
        check: { skill: 'governance', difficulty: 7 },
        success: {
          text: 'As pessoas migram porque a opção aprovada funciona. Dados pessoais ficam fora por padrão.',
          effects: { reputation: 2, xp: 5, skills: { governance: 1 } },
        },
        failure: {
          text: 'A ferramenta demora a sair, e parte do time volta para o chatbot antigo.',
          effects: { xp: 2 },
        },
      },
      {
        text: 'Bloquear todos os chatbots na rede',
        success: {
          text: 'O uso migra para o celular pessoal, onde ninguém enxerga nada.',
          effects: { xp: 2 },
        },
      },
      {
        text: 'Deixar, a produtividade subiu',
        success: {
          text: 'Um cliente reconhece os próprios dados num relatório de outra empresa.',
          effects: { moral: -1, reputation: -2, xp: 1 },
        },
      },
    ],
  },
];

/** Otávio, das finanças: orçamento, investimento e seguro. */
export const financasCards: Card[] = [
  {
    id: 'orcamento',
    levels: [6, 8],
    tag: 'Orçamento anual',
    icon: 'money',
    title: 'O dinheiro não cobre tudo',
    text: 'Otávio, diretor financeiro, abre a planilha do ano que vem. A soma dos pedidos da sua equipe é quase o dobro do limite. “Escolha”, ele diz.',
    choices: [
      {
        text: 'Montar o orçamento por risco',
        exercise: 'orcamento',
        success: {
          text: 'Cada real tem um motivo. O que ficou de fora também está escrito, com quem aceitou o risco.',
          effects: { reputation: 2, xp: 6, skills: { business: 1 } },
        },
        failure: {
          text: 'O orçamento é aprovado, mas deixa buracos grandes demais. Alguns vão cobrar a conta.',
          effects: { xp: 3 },
        },
      },
      {
        text: 'Cortar a mesma porcentagem de tudo',
        success: {
          text: 'Ninguém reclama e nenhum projeto fica de pé. Metade de um backup não restaura nada.',
          effects: { reputation: -1, xp: 2 },
        },
      },
    ],
  },
  {
    id: 'justificativa',
    levels: [5, 7],
    tag: 'Negócios',
    icon: 'file',
    title: 'Quanto custa não fazer nada?',
    text: 'Você pede R$ 200 mil para trocar o sistema de acesso. Otávio devolve o pedido com uma pergunta escrita à mão: “E se não fizermos?”',
    choices: [
      {
        text: 'Estimar a perda anual esperada e comparar',
        check: { skill: 'business', difficulty: 7 },
        success: {
          text: 'Duas paradas por ano, R$ 180 mil cada. O investimento se paga em menos de um ano. Aprovado.',
          effects: { reputation: 1, xp: 5, skills: { business: 1 } },
        },
        failure: {
          text: 'Otávio desmonta uma das contas na hora. Ele aprova só um piloto.',
          effects: { xp: 3 },
        },
      },
      {
        text: 'Mostrar notícias assustadoras de ataques',
        success: {
          text: '“E o que isso tem a ver conosco?”, ele pergunta. O pedido volta para a gaveta.',
          effects: { xp: 1 },
        },
      },
      {
        text: 'Inventar números que impressionem',
        success: {
          text: 'A verba sai. Na revisão do ano, ninguém encontra a fonte dos números, e seu nome está na capa.',
          effects: { moral: -2, reputation: -2, xp: 1 },
        },
      },
    ],
  },
  {
    id: 'seguro',
    levels: [6, 8],
    tag: 'Riscos',
    icon: 'shield',
    title: 'O seguro contra ataques',
    text: 'Uma seguradora oferece cobertura para incidentes digitais. O questionário pergunta se todos os acessos remotos usam segundo fator. Quase todos usam.',
    choices: [
      {
        text: 'Declarar a verdade e corrigir o que falta',
        check: { skill: 'business', difficulty: 7 },
        success: {
          text: 'O prêmio sobe um pouco, mas a apólice vale. Em dois meses, o “quase” deixa de existir.',
          effects: { moral: 1, reputation: 1, xp: 5, skills: { business: 1 } },
        },
        failure: {
          text: 'A seguradora pede mais garantias e adia a proposta. Você sai com uma lista útil de falhas.',
          effects: { moral: 1, xp: 3 },
        },
      },
      {
        text: 'Marcar “sim” e resolver depois',
        success: {
          text: 'Quando a empresa precisa do seguro, a declaração falsa aparece na primeira página da recusa.',
          effects: { moral: -2, reputation: -2, xp: 1 },
        },
      },
      {
        text: 'Contratar e cortar a verba de proteção',
        success: {
          text: 'O seguro paga parte do prejuízo. Não devolve os clientes nem os dados.',
          effects: { reputation: -1, xp: 2 },
        },
      },
    ],
  },
  {
    id: 'legado',
    levels: [5, 8],
    tag: 'Negócios',
    icon: 'server',
    title: 'O sistema de 1998',
    text: 'O faturamento depende de um sistema sem atualização há mais de vinte anos. Trocar leva dezoito meses. Desligar para a empresa.',
    choices: [
      {
        text: 'Isolar agora e planejar a troca por etapas',
        check: { skill: 'network', difficulty: 8 },
        success: {
          text: 'O sistema passa a falar só com quem precisa, e tudo é registrado. A troca ganha prazo e dono.',
          effects: { reputation: 2, xp: 5, skills: { business: 1 } },
        },
        failure: {
          text: 'O isolamento derruba a emissão de notas por uma tarde. Na segunda tentativa, funciona.',
          effects: { xp: 3 },
        },
      },
      {
        text: 'Pedir a aceitação formal do risco, com prazo',
        success: {
          text: 'A diretoria assina: seis meses, com revisão mensal. Agora o risco tem dono.',
          effects: { reputation: 1, xp: 3, skills: { governance: 1 } },
        },
      },
      {
        text: 'Não tocar no assunto',
        success: {
          text: 'Nada acontece este mês. O risco continua crescendo, sem que ninguém saiba que ele existe.',
          effects: { reputation: -1, xp: 1 },
        },
      },
    ],
  },
  {
    id: 'corte',
    levels: [6, 8],
    tag: 'Orçamento',
    icon: 'money',
    title: 'Corte de 20%',
    text: 'As vendas caíram, e todas as áreas precisam cortar 20%. Otávio quer a sua lista até o fim da semana.',
    choices: [
      {
        text: 'Cortar ferramentas repetidas e mostrar o risco do resto',
        check: { skill: 'business', difficulty: 8 },
        success: {
          text: 'Três ferramentas faziam a mesma coisa. O corte sai quase sem perda de proteção.',
          effects: { reputation: 2, xp: 5, skills: { business: 1 } },
        },
        failure: {
          text: 'Você acha 12%. O resto sai de um projeto importante, com o risco registrado.',
          effects: { xp: 3 },
        },
      },
      {
        text: 'Cortar treinamento e testes de backup',
        success: {
          text: 'A planilha fecha rápido. São justamente os dois itens que ninguém nota até faltarem.',
          effects: { reputation: -1, xp: 2 },
        },
      },
      {
        text: 'Recusar qualquer corte',
        success: {
          text: 'Otávio corta por você, sem saber o que cada linha protege.',
          effects: { reputation: -1, xp: 1 },
        },
      },
    ],
  },
];

/** Helena, do conselho: estratégia, crise pública e decisões de CISO. */
export const conselhoCards: Card[] = [
  {
    id: 'conselho',
    levels: [6, 8],
    tag: 'Conselho',
    icon: 'mic',
    title: 'Dez minutos com o conselho',
    text: 'Helena, presidente do conselho, reserva dez minutos da reunião para a segurança. São sete pessoas que entendem de negócio, e nenhuma de tecnologia.',
    choices: [
      {
        text: 'Apresentar e responder às perguntas',
        exercise: 'conselho',
        success: {
          text: 'Eles entendem o risco, a decisão e o prazo. Você sai com o apoio e com um convite para voltar.',
          effects: { reputation: 2, xp: 6, skills: { business: 1, leadership: 1 } },
        },
        failure: {
          text: 'Os conselheiros trocam olhares. Helena agradece e passa ao próximo assunto.',
          effects: { xp: 3 },
        },
      },
      {
        text: 'Enviar um relatório técnico de oitenta páginas',
        success: {
          text: 'Ninguém passa da página três. A decisão fica para a próxima reunião.',
          effects: { reputation: -1, xp: 1 },
        },
      },
    ],
  },
  {
    id: 'apetite',
    levels: [7, 8],
    tag: 'Estratégia',
    icon: 'nodes',
    title: 'Quanto risco a empresa aceita?',
    text: 'A área de produto quer lançar em três semanas. Segurança pede três meses. Helena quer uma regra que sirva também para as próximas brigas.',
    choices: [
      {
        text: 'Definir com o conselho o apetite a risco',
        check: { skill: 'governance', difficulty: 8 },
        success: {
          text: 'Fica escrito: dados de saúde, tolerância mínima; páginas de divulgação, liberdade para testar.',
          effects: { reputation: 2, xp: 6, skills: { governance: 1 } },
        },
        failure: {
          text: 'A conversa fica abstrata. Vocês combinam testar a ideia com três casos reais.',
          effects: { xp: 3 },
        },
      },
      {
        text: 'Segurança decide sozinha, caso a caso',
        success: {
          text: 'Você vira o gargalo de todos os projetos. Alguns passam a lançar sem avisar.',
          effects: { reputation: -1, xp: 2 },
        },
      },
      {
        text: 'Deixar cada diretor decidir o seu risco',
        success: {
          text: 'Cada um aceita riscos que caem sobre os outros. Ninguém enxerga a soma.',
          effects: { xp: 1 },
        },
      },
    ],
  },
  {
    id: 'fusao',
    levels: [7, 8],
    tag: 'Estratégia',
    icon: 'search',
    title: 'A empresa que vamos comprar',
    text: 'O conselho vai comprar uma concorrente e pede a sua opinião. O negócio fecha em duas semanas, e a outra empresa diz que “nunca teve incidentes”.',
    choices: [
      {
        text: 'Fazer uma avaliação de segurança antes de fechar',
        check: { skill: 'business', difficulty: 8 },
        success: {
          text: 'Aparece uma invasão antiga, nunca investigada. O preço cai, e o contrato ganha garantias.',
          effects: { reputation: 2, xp: 6, skills: { business: 1 } },
        },
        failure: {
          text: 'Duas semanas não bastam. Seu relatório lista o que não deu para verificar, e isso já ajuda.',
          effects: { reputation: 1, xp: 3 },
        },
      },
      {
        text: 'Ligar as duas redes no primeiro dia',
        success: {
          text: 'Quem já estava dentro da rede deles agora está dentro da sua.',
          effects: { reputation: -2, xp: 1 },
        },
      },
      {
        text: 'Aceitar a palavra deles',
        success: {
          text: '“Nunca tivemos incidentes” queria dizer “nunca procuramos”.',
          effects: { reputation: -1, xp: 1 },
        },
      },
    ],
  },
  {
    id: 'crisepublica',
    levels: [7, 8],
    tag: 'Crise',
    icon: 'mic',
    title: 'As câmeras na porta',
    text: 'O ataque saiu no jornal da manhã. Há jornalistas na entrada, clientes nas redes e funcionários sem saber o que dizer. Helena liga: “Quem fala, e o que diz?”',
    choices: [
      {
        text: 'Um porta-voz, fatos confirmados e hora para o próximo aviso',
        check: { skill: 'leadership', difficulty: 8 },
        success: {
          text: '“Isto é o que sabemos, isto é o que ainda não sabemos, voltamos às 15h.” E vocês voltam.',
          effects: { moral: 1, reputation: 3, xp: 6, skills: { leadership: 1 } },
        },
        failure: {
          text: 'A mensagem sai tarde, mas é honesta. A confiança balança e fica de pé.',
          effects: { moral: 1, xp: 3 },
        },
      },
      {
        text: 'Garantir que nenhum dado vazou',
        success: {
          text: 'À tarde, o grupo criminoso publica uma amostra. A manchete seguinte é sobre a mentira.',
          effects: { moral: -2, reputation: -3, xp: 1 },
        },
      },
      {
        text: 'Não comentar nada',
        success: {
          text: 'Outras pessoas contam a história por vocês, e contam errado.',
          effects: { reputation: -2, xp: 1 },
        },
      },
    ],
  },
  {
    id: 'sucessao',
    levels: [8, 8],
    tag: 'Liderança',
    icon: 'key',
    title: 'E se você sair amanhã?',
    text: 'Helena faz a pergunta que ninguém gosta de ouvir: “Se você sair amanhã, o que para de funcionar?” Você pensa, e a lista é longa.',
    choices: [
      {
        text: 'Preparar sucessores e dividir as decisões',
        check: { skill: 'leadership', difficulty: 8 },
        success: {
          text: 'Seis meses depois, você tira férias de verdade. Ninguém liga, e tudo funciona.',
          effects: { moral: 1, reputation: 2, xp: 6, skills: { leadership: 1 } },
        },
        failure: {
          text: 'Uma das pessoas ainda não está pronta. Agora você sabe no que ela precisa de apoio.',
          effects: { xp: 3 },
        },
      },
      {
        text: 'Manter tudo na sua mão, por segurança',
        success: {
          text: 'Você fica doente numa quinta. Na sexta, um certificado vence e ninguém sabe renovar.',
          effects: { reputation: -1, xp: 1 },
        },
      },
    ],
  },
];

/** Situações de quem coordena gente, apresentadas por Marta. */
export const liderancaCards: Card[] = [
  {
    id: 'esgotamento',
    levels: [6, 8],
    tag: 'Liderança',
    icon: 'siren',
    title: 'O time não aguenta mais',
    text: 'Marta mostra os números do plantão: quatro mil alertas por semana, noventa e cinco por cento falsos. Dois analistas pediram para sair.',
    choices: [
      {
        text: 'Revezar o plantão e ajustar as regras de alerta',
        check: { skill: 'leadership', difficulty: 7 },
        success: {
          text: 'Os alertas caem para trezentos. Os verdadeiros voltam a ser vistos, e uma das pessoas fica.',
          effects: { moral: 1, reputation: 1, xp: 5, skills: { leadership: 1 } },
        },
        failure: {
          text: 'O revezamento funciona, mas os ajustes avançam devagar.',
          effects: { moral: 1, xp: 3 },
        },
      },
      {
        text: 'Pagar hora extra e pedir paciência',
        success: {
          text: 'O dinheiro ajuda por um mês. O alerta que importava passa no meio dos outros.',
          effects: { reputation: -1, xp: 2 },
        },
      },
      {
        text: 'Desligar os alertas que mais incomodam',
        success: {
          text: 'O painel fica verde. Ninguém sabe dizer o que deixou de ser vigiado.',
          effects: { reputation: -2, xp: 1 },
        },
      },
    ],
  },
  {
    id: 'contratacao',
    levels: [6, 8],
    tag: 'Liderança',
    icon: 'chat',
    title: 'Uma vaga, duas pessoas',
    text: 'Chegaram à final uma pessoa com cinco certificações e pouca prática, e outra que veio do suporte e aprende rápido. A equipe é toda parecida entre si.',
    choices: [
      {
        text: 'Decidir com critérios combinados e um teste prático',
        check: { skill: 'leadership', difficulty: 7 },
        success: {
          text: 'O teste mostra o que o currículo escondia. Quem não entrou recebe um retorno que ajuda.',
          effects: { moral: 1, reputation: 1, xp: 5, skills: { leadership: 1 } },
        },
        failure: {
          text: 'O teste foi difícil demais e disse pouco. Vocês refazem com um caso do dia a dia.',
          effects: { xp: 3 },
        },
      },
      {
        text: 'Ficar com quem tem mais certificações',
        success: {
          text: 'Pode dar certo. Você só não sabe se foi por mérito da escolha ou por sorte.',
          effects: { xp: 2 },
        },
      },
      {
        text: 'Escolher quem mais se parece com o time',
        success: {
          text: 'O clima é ótimo. Os pontos cegos continuam exatamente os mesmos.',
          effects: { xp: 1 },
        },
      },
    ],
  },
  {
    id: 'indicadores',
    levels: [6, 7],
    tag: 'Gestão',
    icon: 'nodes',
    title: 'O painel cheio de números',
    text: '“Bloqueamos dois milhões de ataques”, diz o painel da sua área. Marta pergunta: “Isso é bom ou ruim?” Ninguém sabe responder.',
    choices: [
      {
        text: 'Trocar por poucos números que levem a decisões',
        check: { skill: 'governance', difficulty: 7 },
        success: {
          text: 'Ficam quatro: tempo para detectar, tempo para corrigir, cobertura do segundo fator e backups testados.',
          effects: { reputation: 2, xp: 5, skills: { governance: 1 } },
        },
        failure: {
          text: 'Os números são bons, mas os dados estão espalhados. O painel novo atrasa.',
          effects: { xp: 3 },
        },
      },
      {
        text: 'Manter o painel, números grandes impressionam',
        success: {
          text: 'O gráfico sobe todo mês. Ninguém decide nada com ele.',
          effects: { xp: 1 },
        },
      },
      {
        text: 'Mostrar só o que está verde',
        success: {
          text: 'A diretoria descobre o vermelho do pior jeito: por um cliente.',
          effects: { moral: -1, reputation: -2, xp: 1 },
        },
      },
    ],
  },
];

/** Continuidade do negócio, apresentada por Nélio no data center. */
export const continuidadeCards: Card[] = [
  {
    id: 'continuidade',
    levels: [6, 8],
    tag: 'Continuidade',
    icon: 'server',
    title: 'Se o data center parar',
    text: 'Nélio faz as contas em voz alta: “Se este prédio ficar sem energia, voltamos em quantas horas?” Cada diretor responde um número diferente.',
    choices: [
      {
        text: 'Definir com cada área o tempo e a perda aceitáveis',
        check: { skill: 'governance', difficulty: 7 },
        success: {
          text: 'Pagamentos: duas horas. Site: oito. Arquivo morto: uma semana. Agora dá para investir no lugar certo.',
          effects: { reputation: 2, xp: 5, skills: { governance: 1 } },
        },
        failure: {
          text: 'Todos pedem “zero minutos”, até verem o preço. A conversa recomeça na semana seguinte.',
          effects: { xp: 3 },
        },
      },
      {
        text: 'Prometer que tudo volta em uma hora',
        success: {
          text: 'Na primeira queda, a folha de pagamento volta em dois dias. A promessa volta antes.',
          effects: { reputation: -2, xp: 1 },
        },
      },
      {
        text: 'Comprar um segundo gerador e encerrar o assunto',
        success: {
          text: 'A energia está resolvida. Enchente, ataque e erro humano continuam na lista.',
          effects: { xp: 2 },
        },
      },
    ],
  },
  {
    id: 'mesa',
    levels: [6, 8],
    tag: 'Continuidade',
    icon: 'siren',
    title: 'O incêndio de mentira',
    text: 'Você propõe um exercício: numa sala, a diretoria enfrenta um ataque inventado. O chefe de operações acha perda de tempo: “Temos um plano. Está na intranet.”',
    choices: [
      {
        text: 'Fazer o exercício e anotar cada tropeço',
        check: { skill: 'leadership', difficulty: 7 },
        success: {
          text: 'Primeira descoberta: com a rede fora do ar, ninguém acessa a intranet, nem o plano.',
          effects: { reputation: 2, xp: 5, skills: { leadership: 1 } },
        },
        failure: {
          text: 'Metade da diretoria falta. Quem foi sai com três melhorias, e a próxima data já está marcada.',
          effects: { xp: 3 },
        },
      },
      {
        text: 'Confiar no plano escrito',
        success: {
          text: 'O plano cita uma pessoa que saiu há dois anos e um telefone que não existe mais.',
          effects: { reputation: -1, xp: 1 },
        },
      },
    ],
  },
];

/** Cobranças do que ficou fora do orçamento. Chegam sozinhas, semanas depois. */
export const cobrancaCards: Card[] = [
  {
    id: 'cobrancabackup',
    levels: [1, 8],
    scheduled: true,
    tag: 'Consequência do orçamento',
    icon: 'server',
    title: 'O backup que ficou para depois',
    text: 'Um disco queima, e os testes de restauração eram um dos itens cortados do orçamento. O último backup que funciona tem quatro meses.',
    choices: [
      {
        text: 'Restaurar o que existe e contar a verdade às áreas',
        success: {
          text: 'Quatro meses de trabalho são refeitos à mão. Pelo menos ninguém foi pego de surpresa.',
          effects: { moral: 1, reputation: -1, xp: 3 },
        },
      },
      {
        text: 'Dizer que foi uma falha do fabricante',
        success: {
          text: 'O fabricante responde com o registro dos avisos que vocês ignoraram.',
          effects: { moral: -2, reputation: -3, xp: 1 },
        },
      },
    ],
  },
  {
    id: 'cobrancaacesso',
    levels: [1, 8],
    scheduled: true,
    tag: 'Consequência do orçamento',
    icon: 'key',
    title: 'Uma senha bastou',
    text: 'Alguém entrou no e-mail de um diretor com uma senha vazada. O segundo fator tinha ficado fora do orçamento.',
    choices: [
      {
        text: 'Encerrar as sessões e ativar o fator já nos acessos críticos',
        success: {
          text: 'Em dois dias, as contas mais importantes estão protegidas. Custou menos do que se imaginava.',
          effects: { reputation: -1, xp: 3 },
        },
      },
      {
        text: 'Só trocar a senha dele',
        success: {
          text: 'O invasor tinha criado um encaminhamento automático. Ele continua lendo tudo.',
          effects: { reputation: -2, xp: 1 },
        },
      },
    ],
  },
  {
    id: 'cobrancapessoas',
    levels: [1, 8],
    scheduled: true,
    tag: 'Consequência do orçamento',
    icon: 'mail',
    title: 'O e-mail do “presidente”',
    text: 'O financeiro transferiu R$ 90 mil depois de um e-mail urgente do “presidente”. O treinamento das equipes tinha ficado fora do orçamento.',
    choices: [
      {
        text: 'Acionar o banco na hora e criar dupla conferência',
        success: {
          text: 'Parte do dinheiro volta. Transferências grandes agora exigem confirmação por outro canal.',
          effects: { reputation: -1, xp: 3 },
        },
      },
      {
        text: 'Punir quem fez a transferência',
        success: {
          text: 'No próximo golpe, a pessoa que caiu esconde o erro por três dias.',
          effects: { moral: -1, reputation: -2, xp: 1 },
        },
      },
    ],
  },
  {
    id: 'cobrancadeteccao',
    levels: [1, 8],
    scheduled: true,
    tag: 'Consequência do orçamento',
    icon: 'search',
    title: 'Cento e doze dias',
    text: 'Um parceiro avisa: há um invasor na sua rede. Os registros mostram que ele entrou há 112 dias. O monitoramento tinha ficado fora do orçamento.',
    choices: [
      {
        text: 'Conter, investigar o alcance e pedir a verba com os fatos',
        success: {
          text: 'A saída do invasor leva duas semanas. A verba, desta vez, leva dez minutos.',
          effects: { moral: 1, reputation: -1, xp: 4 },
        },
      },
      {
        text: 'Expulsar o invasor e não investigar mais',
        success: {
          text: 'Ele tinha deixado outra porta aberta. Volta na semana seguinte.',
          effects: { reputation: -3, xp: 1 },
        },
      },
    ],
  },
];
