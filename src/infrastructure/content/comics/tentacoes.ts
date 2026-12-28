import type { ComicPanel } from '@/domain/entities/Comic';

export const tentacaoComics: Record<string, ComicPanel[]> = {
  bico: [
    { shot: 'object', object: 'phone', tone: 'red', set: 'room', caption: 'Uma mensagem, 23h40.' },
    { shot: 'bust', who: 'stranger', mood: 'sinister', tone: 'red', set: 'code', speech: 'É só uma olhadinha.' },
    { shot: 'eyes', who: 'hero', mood: 'worried', tone: 'red', thought: 'R$ 5.000...' },
  ],
  convite: [
    { shot: 'bust', who: 'stranger', mood: 'sinister', tone: 'red', set: 'code', speech: 'Sem papelada.' },
    { shot: 'object', object: 'money', tone: 'gold', set: 'void', caption: 'Pagam muito bem.' },
    { shot: 'duel', tone: 'red', set: 'void', caption: 'E ninguém disse o motivo.' },
  ],
  ddos: [
    { shot: 'bust', who: 'client', mood: 'sinister', tone: 'red', set: 'cafe', speech: 'Derrube o site deles.' },
    { shot: 'object', object: 'enter', tone: 'red', set: 'void', caption: 'Bastaria uma tecla.' },
    { shot: 'eyes', who: 'hero', mood: 'sinister', tone: 'red', thought: 'Ninguém vai saber.' },
  ],
  prova: [
    { shot: 'bust', who: 'youth', mood: 'worried', tone: 'gold', set: 'corridor', speech: 'Eu preciso passar nessa matéria.' },
    { shot: 'object', object: 'monitor', tone: 'green', set: 'room', caption: 'Nota final: 3,5' },
    { shot: 'eyes', who: 'hero', mood: 'calm', tone: 'green', thought: 'É só trocar um número.' },
  ],
  resgate: [
    { shot: 'object', object: 'lock', tone: 'red', set: 'code', caption: '“72 horas para pagar.”' },
    { shot: 'bust', who: 'client', mood: 'worried', tone: 'gold', set: 'meeting', speech: 'Você negocia com eles?' },
    { shot: 'duel', tone: 'red', set: 'void', caption: 'Do outro lado, alguém espera.' },
  ],
  insider: [
    { shot: 'object', object: 'file', tone: 'gold', set: 'office', caption: 'Confidencial até sexta-feira.' },
    { shot: 'object', object: 'money', tone: 'red', set: 'city', caption: 'As ações vão despencar.' },
    { shot: 'eyes', who: 'hero', mood: 'sinister', tone: 'gold', thought: 'Só eu sei a data.' },
  ],
};
