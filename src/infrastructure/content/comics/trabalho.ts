import type { ComicPanel } from '@/domain/entities/Comic';

export const trabalhoComics: Record<string, ComicPanel[]> = {
  pclento: [
    { shot: 'bust', who: 'boss', mood: 'angry', tone: 'gold', set: 'office', speech: 'Isto virou uma carroça!' },
    { shot: 'object', object: 'monitor', tone: 'green', set: 'office', caption: 'CPU em 100%.' },
    { shot: 'eyes', who: 'hero', mood: 'calm', tone: 'green', thought: 'Este processo não é daqui.' },
  ],
  notebook: [
    { shot: 'bust', who: 'coworker', mood: 'shock', tone: 'blue', set: 'office', speech: 'Deixei o notebook no ônibus!' },
    { shot: 'object', object: 'laptop', tone: 'red', set: 'city', fx: 'rain', caption: 'Em algum lugar da cidade...' },
    { shot: 'bust', who: 'hero', mood: 'worried', tone: 'red', set: 'office', speech: 'O disco era criptografado?' },
  ],
  plantao: [
    { shot: 'object', object: 'alarm', tone: 'red', set: 'room', sfx: 'Bip!', caption: '3h da manhã.' },
    { shot: 'object', object: 'server', tone: 'blue', set: 'servers', caption: 'Dados saindo. Muitos dados.' },
    { shot: 'eyes', who: 'hero', mood: 'shock', tone: 'blue', fx: 'speed', thought: 'Isto não é backup.' },
  ],
  phishint: [
    { shot: 'bust', who: 'boss', mood: 'smile', tone: 'gold', set: 'meeting', speech: 'Quero saber quem cairia.' },
    { shot: 'object', object: 'mail', tone: 'red', set: 'void', caption: 'Uma isca perfeita.' },
    { shot: 'eyes', who: 'hero', mood: 'sinister', tone: 'red', thought: 'Até onde devo ir?' },
  ],
  freela: [
    { shot: 'bust', who: 'client', mood: 'worried', tone: 'gold', set: 'cafe', speech: 'A Black Friday é em duas semanas.' },
    { shot: 'object', object: 'laptop', tone: 'blue', set: 'cafe', caption: 'Uma loja pequena, um site frágil.' },
    { shot: 'bust', who: 'hero', mood: 'calm', tone: 'blue', set: 'cafe', speech: 'Vamos falar de contrato.' },
  ],
  auditoria: [
    { shot: 'object', object: 'file', tone: 'gold', set: 'meeting', caption: 'O seu relatório. As falhas deles.' },
    { shot: 'bust', who: 'boss', mood: 'sinister', tone: 'red', set: 'meeting', speech: 'Precisamos mesmo citar isso?' },
    { shot: 'duel', tone: 'red', set: 'void', caption: 'A auditoria começa amanhã.' },
  ],
  visitante: [
    { shot: 'bust', who: 'technician', mood: 'smile', tone: 'gold', set: 'corridor', speech: 'Vim ver o ar-condicionado.' },
    { shot: 'object', object: 'key', tone: 'blue', set: 'servers', caption: 'A sala dos servidores.' },
    { shot: 'eyes', who: 'hero', mood: 'calm', tone: 'gold', thought: 'Por que tanta pressa?' },
  ],
  patch: [
    { shot: 'object', object: 'terminal', tone: 'red', set: 'code', caption: 'Atualização crítica pendente.' },
    { shot: 'bust', who: 'boss', mood: 'worried', tone: 'gold', set: 'office', speech: 'Se parar a folha, me demitem!' },
    { shot: 'eyes', who: 'hero', mood: 'calm', tone: 'red', thought: 'E se alguém chegar antes?' },
  ],
  segmenta: [
    { shot: 'object', object: 'nodes', tone: 'red', set: 'code', caption: 'Uma rede só. Tudo conectado.' },
    { shot: 'bust', who: 'boss', mood: 'calm', tone: 'blue', set: 'meeting', speech: 'Quero paredes entre os setores.' },
    { shot: 'bust', who: 'hero', mood: 'calm', tone: 'blue', set: 'servers', thought: 'Um corte errado derruba tudo.' },
  ],
  cacada: [
    { shot: 'object', object: 'terminal', tone: 'green', set: 'code', caption: 'Registros que ninguém lê.' },
    { shot: 'bust', who: 'hero', mood: 'calm', tone: 'green', set: 'room', speech: 'Me deem um dia.' },
    { shot: 'eyes', who: 'stranger', mood: 'sinister', tone: 'red', caption: 'E se já houver alguém aqui?' },
  ],
  time: [
    { shot: 'bust', who: 'youth', mood: 'smile', tone: 'gold', set: 'classroom', speech: 'É verdade que você é hacker?' },
    { shot: 'object', object: 'book', tone: 'blue', set: 'classroom', caption: 'Cinco estagiários. Um mês.' },
    { shot: 'bust', who: 'hero', mood: 'smile', tone: 'blue', set: 'classroom', thought: 'Por onde eu começo?' },
  ],
};
