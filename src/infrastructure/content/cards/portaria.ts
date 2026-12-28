import type { Card } from '@/domain/entities/Card';

export const portariaBancoCards: Card[] = [
  {
    id: 'cameras',
    levels: [1, 4],
    tag: 'Portaria',
    icon: 'search',
    title: 'As câmeras que todos veem',
    text: 'Sônia, segurança do banco, mostra o sistema de câmeras. O usuário é “admin”, a senha é “admin” e o painel abre de qualquer lugar.',
    choices: [
      {
        text: 'Trocar as senhas e isolar as câmeras da internet',
        check: { skill: 'network', difficulty: 5 },
        success: {
          text: 'As câmeras ficam numa rede só delas. Sônia guarda a senha nova no cofre.',
          effects: { moral: 1, reputation: 1, xp: 3, skills: { network: 1 } },
        },
        failure: {
          text: 'Metade das câmeras cai por uma tarde. Sônia faz a ronda a pé.',
          effects: { reputation: -1, xp: 1 },
        },
      },
      {
        text: 'Trocar a senha agora e abrir um chamado para o resto',
        success: {
          text: 'O pior já está resolvido. A equipe de redes assume na semana seguinte.',
          effects: { moral: 1, xp: 2 },
        },
      },
      {
        text: 'Guardar o endereço do painel para olhar de casa',
        success: {
          text: 'Você passa a noite vendo corredores vazios. O seu acesso fica registrado.',
          effects: { moral: -2, heat: 1, xp: 1 },
        },
      },
    ],
  },
  {
    id: 'carona',
    levels: [1, 3],
    tag: 'Portaria',
    icon: 'shield',
    title: 'Carona na catraca',
    text: 'Sônia aponta para o monitor: uma mulher com duas caixas de pizza passou na catraca logo atrás de um funcionário gentil.',
    choices: [
      {
        text: 'Ir até ela com Sônia e oferecer ajuda',
        success: {
          text: 'Ela não sabe dizer para quem é a pizza. Sônia a acompanha até a saída.',
          effects: { moral: 1, reputation: 1, xp: 2 },
        },
      },
      {
        text: 'Segui-la de longe para entender o que ela quer',
        check: { skill: 'social', difficulty: 6 },
        success: {
          text: 'Ela tira da caixa um aparelho de rede. Era um teste contratado, e você foi a única pessoa a notar.',
          effects: { reputation: 2, xp: 3, skills: { social: 1 } },
        },
        failure: {
          text: 'Você a perde de vista no terceiro andar. A pizza aparece na copa, fria.',
          effects: { reputation: -1, xp: 1 },
        },
      },
      {
        text: 'Deixar para lá, é só uma entrega',
        success: {
          text: 'Era um teste de segurança. O relatório cita a portaria e cita você.',
          effects: { reputation: -1, xp: 1 },
        },
      },
    ],
  },
  {
    id: 'cartaoclonado',
    levels: [3, 5],
    tag: 'Portaria',
    icon: 'nodes',
    title: 'Em dois lugares ao mesmo tempo',
    text: 'O registro de portas mostra o mesmo cartão no cofre e na garagem, com um minuto de diferença. Sônia garante que só viu uma pessoa.',
    choices: [
      {
        text: 'Cruzar os registros com as câmeras',
        check: { skill: 'forensics', difficulty: 7 },
        success: {
          text: 'O cartão foi clonado no restaurante ao lado. Sônia reconhece o rosto na gravação.',
          effects: { moral: 1, reputation: 2, xp: 4, skills: { forensics: 1 } },
        },
        failure: {
          text: 'Os relógios dos dois sistemas não batem. A pista se perde.',
          effects: { xp: 2 },
        },
      },
      {
        text: 'Trocar todos os cartões por modelos com criptografia',
        check: { skill: 'crypto', difficulty: 7 },
        success: {
          text: 'Os cartões antigos param de abrir portas. O clone vira um pedaço de plástico.',
          effects: { reputation: 2, xp: 4, skills: { crypto: 1 } },
        },
        failure: {
          text: 'Os leitores antigos não aceitam o modelo novo. Forma-se fila na portaria a manhã toda.',
          effects: { reputation: -1, xp: 2 },
        },
      },
      {
        text: 'Bloquear aquele cartão e avisar a dona',
        success: {
          text: 'A porta do cofre não abre mais para o clone. Ninguém descobre quem o fez.',
          effects: { moral: 1, xp: 2 },
        },
      },
    ],
  },
];

export const portariaClinicaCards: Card[] = [
  {
    id: 'salaservidor',
    levels: [1, 4],
    tag: 'Portaria',
    icon: 'server',
    title: 'A porta com um calço',
    text: 'Na ronda, Átila encontra a sala do servidor da clínica aberta, presa com um calço de madeira. “É que lá dentro esquenta”, explica alguém.',
    choices: [
      {
        text: 'Fechar a porta e pedir o conserto do ar-condicionado',
        success: {
          text: 'O ar volta a funcionar em dois dias. Átila guarda o calço de lembrança.',
          effects: { moral: 1, reputation: 1, xp: 2 },
        },
      },
      {
        text: 'Conferir se alguém mexeu no servidor',
        check: { skill: 'forensics', difficulty: 6 },
        success: {
          text: 'Havia um pendrive esquecido atrás do gabinete. Você o recolhe como prova.',
          effects: { reputation: 2, xp: 3, skills: { forensics: 1 } },
        },
        failure: {
          text: 'Tudo parece normal, mas ninguém sabe dizer quem entrou ali no último mês.',
          effects: { xp: 1 },
        },
      },
      {
        text: 'Aproveitar a porta aberta e criar um acesso para você',
        success: {
          text: 'Em cinco minutos você tem uma entrada própria. Átila anota o seu nome na ronda.',
          effects: { moral: -3, heat: 1, xp: 2, item: 'acesso' },
        },
      },
    ],
  },
  {
    id: 'lixo',
    levels: [1, 3],
    tag: 'Portaria',
    icon: 'file',
    title: 'O que vai para o lixo',
    text: 'Átila chama você nos fundos da clínica. Um saco rasgado espalhou exames antigos pela calçada, com nome e CPF.',
    choices: [
      {
        text: 'Recolher tudo e propor o descarte com fragmentadora',
        success: {
          text: 'Vocês juntam cada folha. No mês seguinte, a clínica contrata um descarte seguro.',
          effects: { moral: 2, reputation: 1, xp: 2 },
        },
      },
      {
        text: 'Convencer a direção a avisar os pacientes',
        check: { skill: 'social', difficulty: 6 },
        success: {
          text: 'A direção hesita, mas publica o aviso. Os pacientes agradecem a franqueza.',
          effects: { moral: 2, reputation: 2, xp: 3, skills: { social: 1 } },
        },
        failure: {
          text: 'A direção prefere o silêncio e pede que você faça o mesmo.',
          effects: { reputation: -1, xp: 1 },
        },
      },
      {
        text: 'Levar os exames para vender',
        success: {
          text: 'O comprador paga em dinheiro. Átila viu você carregar o saco.',
          effects: { moral: -4, credits: 1500, heat: 2, xp: 1 },
        },
      },
    ],
  },
  {
    id: 'aparelho',
    levels: [3, 5],
    tag: 'Portaria',
    icon: 'wifi',
    title: 'O aparelho atrás da máquina de café',
    text: 'Átila achou uma caixinha preta ligada à tomada de rede, atrás da máquina de café. Ninguém da clínica sabe o que é.',
    choices: [
      {
        text: 'Descobrir para onde ela envia os dados',
        check: { skill: 'network', difficulty: 7 },
        success: {
          text: 'A caixinha copiava as fichas dos pacientes toda noite. A polícia recebe o endereço de destino.',
          effects: { moral: 1, reputation: 2, xp: 4, skills: { network: 1 } },
        },
        failure: {
          text: 'Quem controlava o aparelho percebe e apaga tudo a distância.',
          effects: { reputation: -1, xp: 2 },
        },
      },
      {
        text: 'Desligar, guardar como prova e chamar a perícia',
        success: {
          text: 'A perícia encontra digitais. Átila passa a conferir as tomadas em cada ronda.',
          effects: { moral: 1, reputation: 1, xp: 3 },
        },
      },
      {
        text: 'Deixar ligada e passar a receber uma cópia',
        check: { skill: 'programming', difficulty: 7 },
        success: {
          text: 'As fichas passam a chegar também para você, e há quem pague por elas.',
          effects: { moral: -5, credits: 9000, heat: 2, xp: 2 },
        },
        failure: {
          text: 'O dono do aparelho descobre você. A denúncia anônima chega com o seu nome.',
          effects: { moral: -4, heat: 4 },
        },
      },
    ],
  },
];
