import type { Exercise } from '@/domain/entities/Exercise';
import { capacityExercises } from './capacity';

const [LOW, MEDIUM, HIGH] = [0, 1, 2];
const [REDUCE, TRANSFER, AVOID, ACCEPT] = [0, 1, 2, 3];

export const exercises: Record<string, Exercise> = {
  ...capacityExercises,
  matriz: {
    kind: 'risks',
    briefing: 'Classifique cada risco e escolha o tratamento. São dois pontos por risco: um pela classificação e um pelo tratamento. Você precisa de 6 dos 10 pontos.',
    needed: 6,
    risks: [
      {
        text: 'Phishing contra os funcionários. Três pessoas caíram só neste ano, e o segundo fator já protege as contas mais importantes.',
        likelihood: HIGH,
        impact: MEDIUM,
        treatments: [REDUCE],
        why: 'Acontece o tempo todo, e o segundo fator limita o estrago. O caminho é reduzir, com treinamento, filtro e mais cobertura.',
      },
      {
        text: 'Incêndio que destrói o data center. O prédio tem sensores e nunca teve ocorrência, mas a operação toda fica ali.',
        likelihood: LOW,
        impact: HIGH,
        treatments: [TRANSFER, REDUCE],
        why: 'É raro e pararia a empresa. O seguro transfere parte da perda, e uma cópia fora do prédio reduz o impacto.',
      },
      {
        text: 'O site de receitas da copa sair do ar. Cai toda semana, e ninguém depende dele.',
        likelihood: HIGH,
        impact: LOW,
        treatments: [ACCEPT],
        why: 'Consertar custaria mais do que o problema. Aceitar é uma decisão válida, desde que fique registrada.',
      },
      {
        text: 'Projeto de guardar a biometria dos visitantes. Tentativas de roubo seriam esperadas, um vazamento seria irreversível, e um crachá comum resolve.',
        likelihood: HIGH,
        impact: HIGH,
        treatments: [AVOID],
        why: 'Ninguém troca de digital. Como existe alternativa, o melhor é evitar: não coletar o dado.',
      },
      {
        text: 'Notebook perdido em viagem. Acontece uma ou duas vezes por ano, e os discos ainda não são criptografados.',
        likelihood: MEDIUM,
        impact: MEDIUM,
        treatments: [REDUCE],
        why: 'Criptografar o disco é barato e transforma um vazamento na perda de um aparelho.',
      },
    ],
  },
  orcamento: {
    kind: 'budget',
    briefing: 'Escolha os investimentos do ano. Uma ameaça pode ficar descoberta sem comprometer o resultado. As que ficarem de fora podem cobrar a conta nas próximas semanas.',
    limit: 500,
    tolerated: 1,
    investments: [
      { name: 'Segundo fator para todos', description: 'Chaves e aplicativo para acessos remotos e contas críticas.', cost: 90 },
      { name: 'Backup testado, com cópia isolada', description: 'Cópia fora da rede e um teste de restauração por mês.', cost: 120 },
      { name: 'Monitoramento e resposta 24 horas', description: 'Equipe contratada que vigia os registros e age.', cost: 180 },
      { name: 'Treinamento contínuo', description: 'Simulações curtas e um canal simples para reportar.', cost: 60 },
      { name: 'Correção de vulnerabilidades', description: 'Inventário, prioridades e janela mensal de atualização.', cost: 110 },
      { name: 'Plataforma de inteligência artificial', description: 'Promete “prever ataques”. Sem equipe para operar.', cost: 260 },
      { name: 'Sala de monitoramento com telões', description: 'Impressiona visitantes.', cost: 150 },
    ],
    threats: [
      {
        name: 'Ransomware que apaga os arquivos',
        coveredBy: [1],
        covered: 'com a cópia isolada e testada, a empresa volta a operar.',
        uncovered: 'sem um backup testado, restam o resgate ou o recomeço.',
        cardId: 'cobrancabackup',
      },
      {
        name: 'Senha vazada',
        coveredBy: [0],
        covered: 'só a senha não abre mais nenhuma porta.',
        uncovered: 'basta uma senha reutilizada para alguém entrar.',
        cardId: 'cobrancaacesso',
      },
      {
        name: 'Golpe por e-mail',
        coveredBy: [3],
        covered: 'as pessoas reconhecem o golpe e avisam cedo.',
        uncovered: 'ninguém sabe a quem avisar, e o golpe chega ao financeiro.',
        cardId: 'cobrancapessoas',
      },
      {
        name: 'Invasor silencioso',
        coveredBy: [2],
        covered: 'alguém vê os sinais em horas, e não em meses.',
        uncovered: 'ele pode ficar meses na rede sem ser visto.',
        cardId: 'cobrancadeteccao',
      },
      {
        name: 'Falha conhecida e sem correção',
        coveredBy: [4],
        covered: 'as falhas mais exploradas são corrigidas primeiro.',
        uncovered: 'uma falha antiga continua aberta para a internet.',
      },
    ],
  },
  conselho: {
    kind: 'briefing',
    briefing: 'O conselho faz quatro perguntas. Escolha a resposta que ajuda aquelas pessoas a decidir. Você precisa acertar três.',
    needed: 3,
    questions: [
      {
        question: '“Afinal, qual é o nosso maior risco hoje?”',
        options: [
          { text: 'Uma parada de três dias nos pagamentos, por ransomware. Isso custaria cerca de R$ 4 milhões.', good: true, why: 'Diz o que para, por quê e quanto custa. É o vocabulário de quem decide.' },
          { text: 'Temos 47 CVEs críticas, com CVSS acima de 9, no perímetro.', good: false, why: 'Está correto e não quer dizer nada para quem não é da área.' },
          { text: 'São muitos. O cenário mundial está cada vez pior.', good: false, why: 'Assusta sem informar. Ninguém consegue decidir com isso.' },
        ],
      },
      {
        question: '“Se aprovarmos a verba, vamos estar cem por cento seguros?”',
        options: [
          { text: 'Sim. Com este pacote, ficamos blindados.', good: false, why: 'Segurança total não existe. No primeiro incidente, a sua palavra perde o valor.' },
          { text: 'Não. O risco cai de alto para médio, e a recuperação passa de três dias para oito horas.', good: true, why: 'É honesto e mostra o que o dinheiro compra: menos risco e volta mais rápida.' },
          { text: 'Segurança é um processo complexo, difícil de medir.', good: false, why: 'Fugir da pergunta faz parecer que você não sabe.' },
        ],
      },
      {
        question: '“Como estamos em comparação com outras empresas do setor?”',
        options: [
          { text: 'Estamos muito à frente de todo mundo.', good: false, why: 'Sem fonte, é só opinião, e alguém vai pedir a fonte.' },
          { text: 'Não vale a pena comparar, cada empresa é única.', good: false, why: 'A pergunta é legítima: comparar ajuda o conselho a calibrar o investimento.' },
          { text: 'Numa avaliação pelo NIST CSF, estamos bem em proteger e fracos em recuperar. A verba ataca esse ponto.', good: true, why: 'Usa uma referência conhecida, admite a fraqueza e a liga ao pedido.' },
        ],
      },
      {
        question: '“O que você precisa de nós?”',
        options: [
          { text: 'Só queria manter todos informados.', good: false, why: 'Você tinha o tempo de quem decide e não pediu nada.' },
          { text: 'A aprovação de R$ 500 mil hoje, e um diretor responsável pelo plano de recuperação.', good: true, why: 'Pede uma decisão clara, com valor, data e dono.' },
          { text: 'Mais apoio à segurança em geral.', good: false, why: 'Todos concordam, e nada acontece.' },
        ],
      },
    ],
  },
};
