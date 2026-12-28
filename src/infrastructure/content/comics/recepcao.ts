import type { ComicPanel } from '@/domain/entities/Comic';

export const recepcaoComics: Record<string, ComicPanel[]> = {
  semcracha: [
    { shot: 'bust', who: 'boss', mood: 'angry', tone: 'gold', set: 'corridor', speech: 'Sabe com quem está falando?' },
    { shot: 'bust', who: 'receptionist', mood: 'worried', tone: 'blue', set: 'office', speech: 'Eu libero?' },
    { shot: 'eyes', who: 'hero', mood: 'calm', tone: 'gold', thought: 'Diretor de qual filial?' },
  ],
  falsosuporte: [
    { shot: 'object', object: 'phone', tone: 'red', set: 'office', sfx: 'Trim!', caption: 'Terceira ligação do dia.' },
    { shot: 'bust', who: 'receptionist', mood: 'worried', tone: 'blue', set: 'office', speech: 'Ele diz que é urgente...' },
    { shot: 'eyes', who: 'hero', mood: 'calm', tone: 'red', thought: 'O suporte nunca pede senha.' },
  ],
  agenda: [
    { shot: 'bust', who: 'receptionist', mood: 'worried', tone: 'grey', set: 'corridor', speech: 'Não conta para ninguém.' },
    { shot: 'object', object: 'money', tone: 'gold', set: 'void', caption: 'R$ 4.000 por uma lista de voos.' },
    { shot: 'eyes', who: 'hero', mood: 'calm', tone: 'gold', thought: 'Quem quer saber onde eles estão?' },
  ],
  telavirada: [
    { shot: 'object', object: 'monitor', tone: 'blue', set: 'corridor', caption: 'Nome. Idade. Exame.' },
    { shot: 'bust', who: 'attendant', mood: 'smile', tone: 'green', set: 'office', speech: 'Próximo, por favor!' },
    { shot: 'eyes', who: 'hero', mood: 'shock', tone: 'blue', fx: 'speed', thought: 'A fila inteira está lendo.' },
  ],
  prontuario: [
    { shot: 'object', object: 'mic', tone: 'gold', set: 'city', fx: 'rain', caption: 'Repórteres na calçada desde cedo.' },
    { shot: 'bust', who: 'attendant', mood: 'worried', tone: 'green', set: 'office', speech: 'Alguém tentou abrir a ficha.' },
    { shot: 'eyes', who: 'hero', mood: 'calm', tone: 'gold', thought: 'Isso vale muito para alguém.' },
  ],
  qrcode: [
    { shot: 'bust', who: 'client', mood: 'angry', tone: 'red', set: 'corridor', speech: 'Mas eu já paguei!' },
    { shot: 'bust', who: 'attendant', mood: 'shock', tone: 'green', set: 'office', speech: 'Este adesivo não é nosso.' },
    { shot: 'eyes', who: 'hero', mood: 'shock', tone: 'red', fx: 'speed', thought: 'Há quanto tempo está aí?' },
  ],
};
