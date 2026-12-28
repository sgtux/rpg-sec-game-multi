import type { ComicPanel } from '@/domain/entities/Comic';

export const dilemaComics: Record<string, ComicPanel[]> = {
  postit: [
    { shot: 'object', object: 'postit', tone: 'gold', set: 'office', caption: 'Dava para ler do corredor.' },
    { shot: 'bust', who: 'colleague', mood: 'smile', tone: 'gold', set: 'office', speech: 'Vou almoçar, já volto!' },
    { shot: 'eyes', who: 'hero', mood: 'calm', tone: 'blue', thought: 'Ninguém está olhando...' },
  ],
  falha: [
    { shot: 'object', object: 'monitor', tone: 'blue', set: 'office', caption: 'Era só bater o ponto.' },
    { shot: 'object', object: 'file', tone: 'gold', set: 'code', caption: 'Nomes. Cargos. Salários.' },
    { shot: 'eyes', who: 'hero', mood: 'shock', tone: 'blue', fx: 'speed', thought: 'Isto está aberto para todos?' },
  ],
  hash: [
    { shot: 'object', object: 'monitor', tone: 'green', set: 'room', caption: '2h14. Um arquivo vazado.' },
    { shot: 'object', object: 'lock', tone: 'green', set: 'code', caption: 'Milhares de senhas embaralhadas.' },
    { shot: 'bust', who: 'hero', mood: 'calm', tone: 'green', set: 'room', thought: 'Quantas delas são fracas?' },
  ],
  vazamento: [
    { shot: 'object', object: 'server', tone: 'blue', set: 'servers', caption: 'Sem senha. Sem barreira.' },
    { shot: 'object', object: 'file', tone: 'red', set: 'code', caption: 'Nome. CPF. Endereço.' },
    { shot: 'eyes', who: 'hero', mood: 'shock', tone: 'red', fx: 'speed', thought: 'São milhares de pessoas...' },
  ],
  usb: [
    { shot: 'back', tone: 'grey', set: 'city', fx: 'rain', caption: 'Estacionamento, 7h50.' },
    { shot: 'object', object: 'usb', tone: 'red', set: 'city', caption: '“Folha de pagamento”' },
    { shot: 'eyes', who: 'hero', mood: 'calm', tone: 'red', thought: 'Quem deixou isto aqui?' },
  ],
  colega: [
    { shot: 'object', object: 'phone', tone: 'red', set: 'office', caption: 'A mensagem não era para você.' },
    { shot: 'bust', who: 'coworker', mood: 'angry', tone: 'red', set: 'corridor', speech: 'O que você viu?' },
    { shot: 'duel', tone: 'red', set: 'void', caption: 'Ele sabe que você sabe.' },
  ],
  doisfatores: [
    { shot: 'bust', who: 'boss', mood: 'angry', tone: 'gold', set: 'meeting', speech: 'Todo dia esse código no celular!' },
    { shot: 'object', object: 'phone', tone: 'blue', set: 'void', caption: 'Seis dígitos. Trinta segundos.' },
    { shot: 'bust', who: 'hero', mood: 'worried', tone: 'blue', set: 'meeting', thought: 'É o que segura a porta...' },
  ],
  divulgacao: [
    { shot: 'object', object: 'bug', tone: 'red', set: 'code', caption: 'Milhões de máquinas afetadas.' },
    { shot: 'object', object: 'mail', tone: 'grey', set: 'void', caption: 'Nenhuma resposta do fabricante.' },
    { shot: 'eyes', who: 'hero', mood: 'calm', tone: 'red', thought: 'O que faço com isto?' },
  ],
  semaforo: [
    { shot: 'object', object: 'monitor', tone: 'gold', set: 'room', caption: 'usuário: admin / senha: admin' },
    { shot: 'object', object: 'traffic', tone: 'red', set: 'city', fx: 'rain', caption: 'Uma cidade inteira ao alcance.' },
    { shot: 'eyes', who: 'hero', mood: 'shock', tone: 'gold', fx: 'speed', thought: 'Um clique e tudo para.' },
  ],
  zeroday: [
    { shot: 'bust', who: 'mentor', mood: 'calm', tone: 'blue', set: 'corridor', speech: 'Este sistema mantém gente viva.' },
    { shot: 'object', object: 'skull', tone: 'red', set: 'code', caption: 'Centenas de hospitais.' },
    { shot: 'eyes', who: 'hero', mood: 'shock', tone: 'red', fx: 'speed', thought: 'Só eu sei que existe.' },
  ],
};
