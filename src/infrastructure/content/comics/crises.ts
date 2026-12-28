import type { ComicPanel } from '@/domain/entities/Comic';

export const criseComics: Record<string, ComicPanel[]> = {
  phishing: [
    { shot: 'object', object: 'mail', tone: 'gold', set: 'office', caption: '“Fatura em atraso. Clique aqui.”' },
    { shot: 'bust', who: 'colleague', mood: 'shock', tone: 'red', set: 'office', speech: 'Eu não mandei esses e-mails!' },
    { shot: 'object', object: 'alarm', tone: 'red', set: 'servers', sfx: 'Bip!', caption: 'Está se espalhando.' },
  ],
  ransom: [
    { shot: 'object', object: 'alarm', tone: 'red', set: 'office', caption: 'Segunda-feira, 8h02.' },
    { shot: 'object', object: 'skull', tone: 'red', set: 'code', caption: '“Seus arquivos são nossos.”' },
    { shot: 'bust', who: 'boss', mood: 'shock', tone: 'blue', set: 'office', fx: 'speed', speech: 'Faça alguma coisa!' },
  ],
  backup: [
    { shot: 'object', object: 'server', tone: 'red', set: 'servers', sfx: 'Crac!', caption: 'O servidor morreu.' },
    { shot: 'bust', who: 'boss', mood: 'worried', tone: 'gold', set: 'office', speech: 'Mas nós temos backup... certo?' },
    { shot: 'eyes', who: 'hero', mood: 'shock', tone: 'blue', fx: 'speed', thought: 'Ninguém nunca testou.' },
  ],
  exfunc: [
    { shot: 'bust', who: 'coworker', mood: 'angry', tone: 'red', set: 'city', fx: 'rain', speech: 'Vocês vão se arrepender.' },
    { shot: 'object', object: 'key', tone: 'red', set: 'servers', caption: 'O acesso dele ainda funciona.' },
    { shot: 'object', object: 'enter', tone: 'red', set: 'void', caption: 'Falta só uma tecla.' },
  ],
  culpado: [
    { shot: 'object', object: 'newspaper', tone: 'grey', set: 'office', caption: 'Está em todos os jornais.' },
    { shot: 'bust', who: 'boss', mood: 'angry', tone: 'red', set: 'meeting', speech: 'Quero um nome até as seis!' },
    { shot: 'eyes', who: 'hero', mood: 'worried', tone: 'blue', thought: 'A verdade está nos logs.' },
  ],
  botnet: [
    { shot: 'bust', who: 'client', mood: 'smile', tone: 'gold', set: 'stage', speech: 'E agora, o nosso lançamento!' },
    { shot: 'object', object: 'nodes', tone: 'red', set: 'code', caption: 'Cem mil máquinas. Um só alvo.' },
    { shot: 'object', object: 'alarm', tone: 'red', set: 'servers', sfx: 'Bip!', caption: 'O site está caindo.' },
  ],
};
