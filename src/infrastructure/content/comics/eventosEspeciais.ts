import type { ComicPanel } from '@/domain/entities/Comic';

export const eventoEspecialComics: Record<string, ComicPanel[]> = {
  intimacao: [
    { shot: 'back', tone: 'red', set: 'corridor', caption: 'Passos no corredor.' },
    { shot: 'bust', who: 'detective', mood: 'calm', tone: 'grey', set: 'office', speech: 'Reconhece este usuário?' },
    { shot: 'eyes', who: 'hero', mood: 'shock', tone: 'red', fx: 'speed', thought: 'É o meu.' },
  ],
  delacao: [
    { shot: 'bust', who: 'detective', mood: 'calm', tone: 'grey', set: 'corridor', speech: 'Você entrega o grupo.' },
    { shot: 'duel', tone: 'red', set: 'void', caption: 'Um acordo. Um só.' },
    { shot: 'bust', who: 'hero', mood: 'worried', tone: 'blue', set: 'room', thought: 'Existe volta?' },
  ],
  agencia: [
    { shot: 'bust', who: 'detective', mood: 'smile', tone: 'blue', set: 'office', speech: 'Acompanhamos o seu trabalho.' },
    { shot: 'object', object: 'shield', tone: 'blue', set: 'city', caption: 'Serviços que não podem parar.' },
    { shot: 'eyes', who: 'hero', mood: 'calm', tone: 'blue', thought: 'Uma vida discreta...' },
  ],
  sindicato: [
    { shot: 'back', tone: 'red', set: 'city', fx: 'rain', caption: 'Um carro preto. Motor ligado.' },
    { shot: 'bust', who: 'stranger', mood: 'sinister', tone: 'red', set: 'city', speech: 'Já sabemos quem você é.' },
    { shot: 'eyes', who: 'hero', mood: 'sinister', tone: 'red', thought: 'Não há porta de saída.' },
  ],
};
