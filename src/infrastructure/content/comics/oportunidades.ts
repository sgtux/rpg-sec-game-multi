import type { ComicPanel } from '@/domain/entities/Comic';

export const oportunidadeComics: Record<string, ComicPanel[]> = {
  bounty: [
    { shot: 'object', object: 'bug', tone: 'green', set: 'code', caption: '“Encontre a falha. Receba o prêmio.”' },
    { shot: 'bust', who: 'hero', mood: 'smile', tone: 'green', set: 'room', fx: 'speed', speech: 'Vamos ver do que sou capaz.' },
    { shot: 'object', object: 'money', tone: 'gold', set: 'void', caption: 'O relógio está correndo.' },
  ],
  blog: [
    { shot: 'object', object: 'mail', tone: 'blue', set: 'room', caption: 'Um convite na caixa de entrada.' },
    { shot: 'object', object: 'laptop', tone: 'blue', set: 'cafe', caption: 'Milhares de leitores.' },
    { shot: 'bust', who: 'hero', mood: 'calm', tone: 'grey', set: 'cafe', thought: 'Quanto devo revelar?' },
  ],
  relatorio: [
    { shot: 'object', object: 'file', tone: 'blue', set: 'office', caption: 'Todas as empresas vão ler.' },
    { shot: 'bust', who: 'client', mood: 'smile', tone: 'gold', set: 'meeting', speech: 'Precisamos de manchetes!' },
    { shot: 'eyes', who: 'hero', mood: 'calm', tone: 'blue', thought: 'E se os números forem mornos?' },
  ],
  tv: [
    { shot: 'object', object: 'mic', tone: 'red', set: 'stage', caption: 'Ao vivo em 3... 2...' },
    { shot: 'bust', who: 'client', mood: 'smile', tone: 'gold', set: 'stage', speech: 'Estamos todos em perigo?' },
    { shot: 'bust', who: 'hero', mood: 'shock', tone: 'blue', set: 'stage', thought: 'O país inteiro está vendo.' },
  ],
};
