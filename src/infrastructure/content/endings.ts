import type { GameCatalog } from '@/domain/entities/GameCatalog';

export const endings: GameCatalog['endings'] = {
  arrested: {
    title: 'Operação Cinza',
    comic: [
      { shot: 'object', object: 'siren', tone: 'red', set: 'city', fx: 'rain', caption: 'Seis da manhã.' },
      { shot: 'bust', who: 'detective', mood: 'calm', tone: 'blue', set: 'corridor', speech: 'Acabou. Mãos onde eu possa ver.' },
      { shot: 'eyes', who: 'hero', mood: 'shock', tone: 'red', fx: 'speed', thought: 'Onde foi que eu errei?' },
    ],
    text: 'Às seis da manhã, a polícia bate na sua porta. Os rastros que você deixou, semana após semana, formaram um caminho inteiro até você. O equipamento é apreendido e a carreira acaba aqui.',
  },
  white: {
    title: 'Diretor de Segurança',
    comic: [
      { shot: 'object', object: 'shield', tone: 'blue', set: 'servers', caption: 'Uma falha avisada de cada vez.' },
      { shot: 'bust', who: 'hero', mood: 'smile', tone: 'blue', set: 'meeting', speech: 'Vamos começar a reunião.' },
      { shot: 'back', tone: 'gold', set: 'city', caption: 'A cidade dorme tranquila.' },
    ],
    text: 'Você chega à diretoria de segurança de uma grande empresa. Cada falha avisada e cada relatório honesto construíram uma reputação que dinheiro nenhum compra.',
  },
  grey: {
    title: 'Freelancer lendário',
    comic: [
      { shot: 'object', object: 'laptop', tone: 'grey', set: 'cafe', caption: 'Outro cliente. Outra cidade.' },
      { shot: 'bust', who: 'hero', mood: 'calm', tone: 'grey', set: 'room', speech: 'Depende. Quanto vocês pagam?' },
      { shot: 'back', tone: 'grey', set: 'city', fx: 'rain', caption: 'Nem herói, nem vilão.' },
    ],
    text: 'Você nunca foi nem herói nem vilão. Trabalhou onde pagavam bem, quase sempre dentro da lei, e aprendeu a viver em um território sem placas.',
  },
  black: {
    title: 'Chefe do submundo',
    comic: [
      { shot: 'back', tone: 'red', set: 'city', fx: 'rain', caption: 'Tudo isto agora é seu.' },
      { shot: 'eyes', who: 'hero', mood: 'sinister', tone: 'red', thought: 'Exatamente como planejado.' },
      { shot: 'bust', who: 'hero', mood: 'worried', tone: 'grey', set: 'room', caption: 'Mas o sono nunca mais veio.' },
    ],
    text: 'Você comanda uma operação que ninguém vê, e tem mais dinheiro do que consegue gastar. Em compensação, nunca mais dormiu sem olhar pela janela, e muita gente ficou sem emprego ou sem dados por causa dos seus contratos.',
  },
};
