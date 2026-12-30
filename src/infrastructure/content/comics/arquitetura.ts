import type { ComicPanel } from '@/domain/entities/Comic';

export const arquiteturaComics: Record<string, ComicPanel[]> = {
  picoloja: [
    { shot: 'object', object: 'traffic', tone: 'red', set: 'servers', caption: 'Previsão: 8.000 acessos por segundo.' },
    { shot: 'bust', who: 'technician', mood: 'worried', tone: 'blue', set: 'servers', speech: 'Hoje aguentamos 1.500.' },
    { shot: 'eyes', who: 'hero', mood: 'calm', tone: 'gold', thought: 'Qual parte quebra primeiro?' },
  ],
  picoinscricao: [
    { shot: 'object', object: 'alarm', tone: 'gold', set: 'office', caption: 'Meio-dia. Nem um minuto antes.' },
    { shot: 'bust', who: 'technician', mood: 'worried', tone: 'blue', set: 'servers', speech: 'Eles vão clicar todos juntos.' },
    { shot: 'eyes', who: 'hero', mood: 'calm', tone: 'blue', thought: 'Precisa ser tudo na mesma hora?' },
  ],
  picopagamento: [
    { shot: 'object', object: 'phone', tone: 'gold', set: 'city', caption: 'Quinto dia útil. Caiu o salário?' },
    { shot: 'bust', who: 'technician', mood: 'worried', tone: 'red', set: 'servers', speech: 'O salário, sim. E o servidor também.' },
    { shot: 'eyes', who: 'hero', mood: 'calm', tone: 'blue', thought: 'E se cair um de novo?' },
  ],
  picorobos: [
    { shot: 'object', object: 'traffic', tone: 'red', set: 'code', caption: '12.000 acessos. Nenhuma compra.' },
    { shot: 'bust', who: 'technician', mood: 'calm', tone: 'blue', set: 'servers', speech: 'Gente não clica assim.' },
    { shot: 'eyes', who: 'hero', mood: 'shock', tone: 'red', fx: 'speed', thought: 'Não são clientes.' },
  ],
};
