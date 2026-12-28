import type { ComicPanel } from '@/domain/entities/Comic';

export const conviteComics: Record<string, ComicPanel[]> = {
  socio: [
    { shot: 'bust', who: 'client', mood: 'smile', tone: 'gold', set: 'cafe', speech: 'Precisamos de alguém como você.' },
    { shot: 'object', object: 'shield', tone: 'blue', set: 'city', caption: 'Uma empresa que mal existe.' },
    { shot: 'back', tone: 'gold', set: 'city', caption: 'Ficar ou saltar?' },
  ],
};
