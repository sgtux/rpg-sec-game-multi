import type { ComicPanel } from '@/domain/entities/Comic';

export const aprendizadoComics: Record<string, ComicPanel[]> = {
  curso: [
    { shot: 'object', object: 'book', tone: 'blue', set: 'room', caption: 'Metade a empresa paga.' },
    { shot: 'bust', who: 'hero', mood: 'calm', tone: 'blue', set: 'room', thought: 'A outra metade sai do meu bolso.' },
    { shot: 'back', tone: 'blue', set: 'city', caption: 'Um investimento em você.' },
  ],
  escola: [
    { shot: 'bust', who: 'mentor', mood: 'smile', tone: 'gold', set: 'corridor', speech: 'Eles estão ansiosos.' },
    { shot: 'bust', who: 'youth', mood: 'smile', tone: 'gold', set: 'classroom', speech: 'Dá para invadir qualquer coisa?' },
    { shot: 'bust', who: 'hero', mood: 'worried', tone: 'blue', set: 'classroom', thought: 'Todos olhando para mim.' },
  ],
  conf: [
    { shot: 'back', tone: 'blue', set: 'stage', caption: 'Mil lugares. Todos ocupados.' },
    { shot: 'object', object: 'mic', tone: 'gold', set: 'stage', caption: 'Um microfone aberto.' },
    { shot: 'eyes', who: 'hero', mood: 'calm', tone: 'blue', thought: 'É a minha chance.' },
  ],
  mentoria: [
    { shot: 'bust', who: 'mentor', mood: 'calm', tone: 'gold', set: 'office', speech: 'Você tem talento. Falta método.' },
    { shot: 'object', object: 'file', tone: 'blue', set: 'office', caption: 'Documentos sem fim.' },
    { shot: 'bust', who: 'hero', mood: 'smile', tone: 'blue', set: 'office', thought: 'Ela já viu de tudo.' },
  ],
  pos: [
    { shot: 'object', object: 'book', tone: 'gold', set: 'room', caption: 'Três caminhos.' },
    { shot: 'object', object: 'money', tone: 'grey', set: 'void', caption: 'Uma bolsa parcial.' },
    { shot: 'eyes', who: 'hero', mood: 'calm', tone: 'blue', thought: 'Em que quero ser melhor?' },
  ],
};
