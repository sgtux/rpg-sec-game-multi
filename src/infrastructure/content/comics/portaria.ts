import type { ComicPanel } from '@/domain/entities/Comic';

export const portariaComics: Record<string, ComicPanel[]> = {
  cameras: [
    { shot: 'bust', who: 'guard', mood: 'calm', tone: 'blue', set: 'corridor', speech: 'Daqui eu vejo o banco inteiro.' },
    { shot: 'object', object: 'monitor', tone: 'red', set: 'servers', caption: 'usuário: admin / senha: admin' },
    { shot: 'eyes', who: 'hero', mood: 'shock', tone: 'red', fx: 'speed', thought: 'E quem mais está vendo?' },
  ],
  carona: [
    { shot: 'back', tone: 'gold', set: 'corridor', caption: '“Segura a porta, por favor?”' },
    { shot: 'bust', who: 'guard', mood: 'angry', tone: 'blue', set: 'corridor', speech: 'Ela não passou crachá.' },
    { shot: 'eyes', who: 'hero', mood: 'calm', tone: 'gold', thought: 'Quem pediu pizza às nove?' },
  ],
  cartaoclonado: [
    { shot: 'object', object: 'key', tone: 'red', set: 'corridor', caption: '14h02, cofre. 14h03, garagem.' },
    { shot: 'bust', who: 'guard', mood: 'worried', tone: 'blue', set: 'corridor', speech: 'Eu só vi uma pessoa.' },
    { shot: 'eyes', who: 'hero', mood: 'shock', tone: 'red', fx: 'speed', thought: 'Então existem dois cartões.' },
  ],
  salaservidor: [
    { shot: 'object', object: 'server', tone: 'red', set: 'servers', caption: 'Porta aberta. Ninguém por perto.' },
    { shot: 'bust', who: 'watchman', mood: 'worried', tone: 'blue', set: 'corridor', speech: 'Está assim toda noite.' },
    { shot: 'eyes', who: 'hero', mood: 'calm', tone: 'blue', thought: 'Qualquer um entra aqui.' },
  ],
  lixo: [
    { shot: 'back', tone: 'grey', set: 'city', fx: 'rain', caption: 'Fundos da clínica, 6h40.' },
    { shot: 'object', object: 'file', tone: 'red', set: 'city', caption: 'Exames. Nomes. CPFs.' },
    { shot: 'bust', who: 'watchman', mood: 'worried', tone: 'grey', set: 'city', speech: 'O vento está levando tudo.' },
  ],
  aparelho: [
    { shot: 'bust', who: 'watchman', mood: 'calm', tone: 'blue', set: 'corridor', speech: 'Isto não estava aqui ontem.' },
    { shot: 'object', object: 'wifi', tone: 'red', set: 'void', sfx: 'Bip', caption: 'Uma luz verde, piscando.' },
    { shot: 'eyes', who: 'hero', mood: 'shock', tone: 'red', fx: 'speed', thought: 'Alguém está ouvindo a rede.' },
  ],
};
