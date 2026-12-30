import type { ComicPanel } from '@/domain/entities/Comic';

export const gestaoComics: Record<string, ComicPanel[]> = {
  matriz: [
    { shot: 'object', object: 'postit', tone: 'gold', set: 'office', caption: 'Oitenta e três preocupações.' },
    { shot: 'bust', who: 'mentor', mood: 'worried', tone: 'blue', set: 'meeting', speech: 'Qual delas vem primeiro?' },
    { shot: 'eyes', who: 'hero', mood: 'calm', tone: 'blue', thought: 'Nem tudo é urgente.' },
  ],
  lgpdincidente: [
    { shot: 'object', object: 'monitor', tone: 'red', set: 'office', caption: 'Link público. Nome, CPF, exames.' },
    { shot: 'bust', who: 'mentor', mood: 'worried', tone: 'blue', set: 'meeting', speech: 'O prazo já está correndo.' },
    { shot: 'eyes', who: 'hero', mood: 'shock', tone: 'red', fx: 'speed', thought: 'O que já sabemos com certeza?' },
  ],
  retencao: [
    { shot: 'object', object: 'server', tone: 'grey', set: 'servers', caption: 'Doze anos de documentos.' },
    { shot: 'bust', who: 'coworker', mood: 'calm', tone: 'gold', set: 'office', speech: 'Vai que precisa um dia...' },
    { shot: 'eyes', who: 'hero', mood: 'calm', tone: 'blue', thought: 'O que não existe não vaza.' },
  ],
  terceiro: [
    { shot: 'object', object: 'file', tone: 'gold', set: 'meeting', caption: 'Quarenta páginas. Assinar aqui.' },
    { shot: 'bust', who: 'mentor', mood: 'calm', tone: 'blue', set: 'meeting', speech: 'E se eles forem invadidos?' },
    { shot: 'eyes', who: 'hero', mood: 'worried', tone: 'gold', thought: 'Os dados continuam sendo nossos.' },
  ],
  politica: [
    { shot: 'object', object: 'book', tone: 'grey', set: 'office', caption: 'Página 61: uso de disquetes.' },
    { shot: 'bust', who: 'mentor', mood: 'smile', tone: 'blue', set: 'meeting', speech: 'Você leu até o fim?' },
    { shot: 'eyes', who: 'hero', mood: 'calm', tone: 'blue', thought: 'Nem eu.' },
  ],
  iacorporativa: [
    { shot: 'object', object: 'laptop', tone: 'blue', set: 'office', caption: '“Resuma esta lista de clientes.”' },
    { shot: 'bust', who: 'coworker', mood: 'smile', tone: 'gold', set: 'office', speech: 'Economizei três horas!' },
    { shot: 'eyes', who: 'hero', mood: 'shock', tone: 'red', fx: 'speed', thought: 'E para onde ela foi?' },
  ],
  orcamento: [
    { shot: 'object', object: 'money', tone: 'gold', set: 'meeting', caption: 'Pedidos: 970. Limite: 500.' },
    { shot: 'bust', who: 'boss', mood: 'calm', tone: 'grey', set: 'meeting', speech: 'Escolha.' },
    { shot: 'eyes', who: 'hero', mood: 'worried', tone: 'gold', thought: 'O que não posso deixar de fora?' },
  ],
  justificativa: [
    { shot: 'object', object: 'postit', tone: 'gold', set: 'office', caption: '“E se não fizermos?”' },
    { shot: 'bust', who: 'boss', mood: 'calm', tone: 'grey', set: 'meeting', speech: 'Me convença com números.' },
    { shot: 'eyes', who: 'hero', mood: 'calm', tone: 'blue', thought: 'Quanto custa cada parada?' },
  ],
  seguro: [
    { shot: 'object', object: 'file', tone: 'blue', set: 'meeting', caption: 'Pergunta 14: todos? ( ) sim ( ) não' },
    { shot: 'bust', who: 'client', mood: 'smile', tone: 'gold', set: 'meeting', speech: 'É só marcar e assinar.' },
    { shot: 'eyes', who: 'hero', mood: 'worried', tone: 'gold', thought: '“Quase todos” não é “todos”.' },
  ],
  legado: [
    { shot: 'object', object: 'server', tone: 'grey', set: 'servers', caption: 'Ligado desde 1998.' },
    { shot: 'bust', who: 'technician', mood: 'worried', tone: 'red', set: 'servers', speech: 'Não encosta nele!' },
    { shot: 'eyes', who: 'hero', mood: 'calm', tone: 'blue', thought: 'Se não dá para trocar, dá para cercar.' },
  ],
  corte: [
    { shot: 'object', object: 'newspaper', tone: 'grey', set: 'office', caption: 'Vendas em queda.' },
    { shot: 'bust', who: 'boss', mood: 'worried', tone: 'grey', set: 'meeting', speech: 'Vinte por cento. Até sexta.' },
    { shot: 'eyes', who: 'hero', mood: 'worried', tone: 'gold', thought: 'O que cortar sem abrir um buraco?' },
  ],
  conselho: [
    { shot: 'back', tone: 'gold', set: 'meeting', caption: 'Sete cadeiras. Dez minutos.' },
    { shot: 'bust', who: 'client', mood: 'calm', tone: 'blue', set: 'meeting', speech: 'Pode começar.' },
    { shot: 'eyes', who: 'hero', mood: 'calm', tone: 'gold', thought: 'Sem siglas.' },
  ],
  apetite: [
    { shot: 'duel', tone: 'red', set: 'meeting', caption: 'Três semanas contra três meses.' },
    { shot: 'bust', who: 'client', mood: 'calm', tone: 'blue', set: 'meeting', speech: 'Quero uma regra, não uma briga.' },
    { shot: 'eyes', who: 'hero', mood: 'calm', tone: 'blue', thought: 'Quem decide quanto risco é demais?' },
  ],
  fusao: [
    { shot: 'object', object: 'file', tone: 'gold', set: 'meeting', caption: '“Nunca tivemos incidentes.”' },
    { shot: 'bust', who: 'client', mood: 'smile', tone: 'gold', set: 'meeting', speech: 'Fechamos em duas semanas.' },
    { shot: 'eyes', who: 'hero', mood: 'worried', tone: 'red', thought: 'O que mais estamos comprando?' },
  ],
  crisepublica: [
    { shot: 'object', object: 'newspaper', tone: 'red', set: 'city', caption: 'Capa do jornal, 6h da manhã.' },
    { shot: 'object', object: 'phone', tone: 'red', set: 'office', caption: 'Quarenta e uma ligações.' },
    { shot: 'eyes', who: 'hero', mood: 'worried', tone: 'red', fx: 'speed', thought: 'Uma frase errada piora tudo.' },
  ],
  sucessao: [
    { shot: 'bust', who: 'client', mood: 'calm', tone: 'blue', set: 'meeting', speech: 'E se você sair amanhã?' },
    { shot: 'object', object: 'key', tone: 'gold', set: 'void', caption: 'Só você tem esta.' },
    { shot: 'eyes', who: 'hero', mood: 'worried', tone: 'blue', thought: 'A lista é longa.' },
  ],
  esgotamento: [
    { shot: 'object', object: 'alarm', tone: 'red', set: 'office', sfx: 'Bip!', caption: 'Alerta 3.991 da semana.' },
    { shot: 'bust', who: 'coworker', mood: 'worried', tone: 'grey', set: 'office', speech: 'Não durmo direito há um mês.' },
    { shot: 'eyes', who: 'hero', mood: 'worried', tone: 'blue', thought: 'Isto não é falta de esforço.' },
  ],
  contratacao: [
    { shot: 'duel', tone: 'blue', set: 'meeting', caption: 'Uma vaga. Duas pessoas.' },
    { shot: 'object', object: 'file', tone: 'gold', set: 'meeting', caption: 'Cinco selos ou cinco anos?' },
    { shot: 'eyes', who: 'hero', mood: 'calm', tone: 'blue', thought: 'O que esta vaga precisa de fato?' },
  ],
  indicadores: [
    { shot: 'object', object: 'monitor', tone: 'green', set: 'office', caption: '2.000.000 de ataques bloqueados!' },
    { shot: 'bust', who: 'boss', mood: 'calm', tone: 'blue', set: 'meeting', speech: 'Isso é bom ou ruim?' },
    { shot: 'eyes', who: 'hero', mood: 'worried', tone: 'blue', thought: 'Boa pergunta.' },
  ],
  continuidade: [
    { shot: 'object', object: 'server', tone: 'red', set: 'servers', sfx: 'Clac', caption: 'E se tudo apagar?' },
    { shot: 'bust', who: 'technician', mood: 'worried', tone: 'blue', set: 'servers', speech: 'Voltamos em quantas horas?' },
    { shot: 'eyes', who: 'hero', mood: 'calm', tone: 'blue', thought: 'Depende do que precisa voltar.' },
  ],
  mesa: [
    { shot: 'back', tone: 'blue', set: 'meeting', caption: 'Um ataque inventado. Uma sala real.' },
    { shot: 'bust', who: 'boss', mood: 'angry', tone: 'grey', set: 'meeting', speech: 'Está tudo na intranet.' },
    { shot: 'eyes', who: 'hero', mood: 'calm', tone: 'gold', thought: 'E quando a intranet cair?' },
  ],
  cobrancabackup: [
    { shot: 'object', object: 'server', tone: 'red', set: 'servers', sfx: 'Crac!', caption: 'Um disco. Era o que faltava.' },
    { shot: 'bust', who: 'technician', mood: 'shock', tone: 'red', set: 'servers', speech: 'O último bom é de quatro meses!' },
    { shot: 'eyes', who: 'hero', mood: 'worried', tone: 'red', thought: 'Este item estava na minha lista.' },
  ],
  cobrancaacesso: [
    { shot: 'object', object: 'key', tone: 'red', set: 'code', caption: 'Acesso aceito. 3h12.' },
    { shot: 'bust', who: 'stranger', mood: 'sinister', tone: 'red', set: 'code' },
    { shot: 'eyes', who: 'hero', mood: 'shock', tone: 'red', fx: 'speed', thought: 'Só pediram a senha.' },
  ],
  cobrancapessoas: [
    { shot: 'object', object: 'mail', tone: 'red', set: 'office', caption: '“Urgente. Não ligue, estou em reunião.”' },
    { shot: 'bust', who: 'colleague', mood: 'shock', tone: 'grey', set: 'office', speech: 'Mas era o presidente...' },
    { shot: 'eyes', who: 'hero', mood: 'worried', tone: 'red', thought: 'Ninguém ensinou a desconfiar.' },
  ],
  cobrancadeteccao: [
    { shot: 'object', object: 'monitor', tone: 'red', set: 'servers', caption: 'Primeiro acesso: 112 dias atrás.' },
    { shot: 'bust', who: 'detective', mood: 'calm', tone: 'grey', set: 'office', speech: 'Vocês não perceberam nada?' },
    { shot: 'eyes', who: 'hero', mood: 'shock', tone: 'red', fx: 'speed', thought: 'Ninguém estava olhando.' },
  ],
};
