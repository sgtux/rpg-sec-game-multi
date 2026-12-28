import type { ComicPanel } from '@/domain/entities/Comic';

export const redeComics: Record<string, ComicPanel[]> = {
  wifi: [
    { shot: 'bust', who: 'hero', mood: 'calm', tone: 'gold', set: 'cafe', caption: 'Só um café antes do trabalho.' },
    { shot: 'object', object: 'wifi', tone: 'green', set: 'cafe', caption: 'Rede aberta. Trinta pessoas.' },
    { shot: 'eyes', who: 'hero', mood: 'sinister', tone: 'green', thought: 'Dá para ver tudo daqui.' },
  ],
};
