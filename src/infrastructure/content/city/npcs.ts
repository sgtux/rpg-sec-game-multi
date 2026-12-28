import type { Card } from '@/domain/entities/Card';
import type { Npc } from '@/domain/entities/World';
import { aprendizadoCards } from '../cards/aprendizado';
import { conviteCards } from '../cards/convites';
import { criseCards } from '../cards/crises';
import { dilemaCards } from '../cards/dilemas';
import { oportunidadeCards } from '../cards/oportunidades';
import { portariaBancoCards, portariaClinicaCards } from '../cards/portaria';
import { recepcaoBancoCards, recepcaoClinicaCards } from '../cards/recepcao';
import { redeCards } from '../cards/rede';
import { tentacaoCards } from '../cards/tentacoes';
import { trabalhoCards } from '../cards/trabalho';

const idsOf = (...decks: Card[][]) => decks.flat().map((card) => card.id);

/** Cada NPC apresenta uma categoria de situações. Os eventos especiais chegam sozinhos. */
export const npcs: Npc[] = [
  {
    id: 'marta',
    name: 'Marta',
    role: 'Gerente de TI',
    position: { x: 12, y: 5 },
    facing: 'down',
    outfit: 'social',
    cardIds: idsOf(trabalhoCards),
    busyLine: 'Já falamos nesta semana. Resolva outra coisa na cidade e volte depois.',
  },
  {
    id: 'nelio',
    name: 'Nélio',
    role: 'Plantonista do data center',
    position: { x: 36, y: 6 },
    facing: 'down',
    outfit: 'colete',
    cardIds: idsOf(criseCards, redeCards),
    busyLine: 'Por enquanto está tudo no ar. Dê uma volta e passe aqui depois.',
  },
  {
    id: 'iara',
    name: 'Iara',
    role: 'Professora',
    position: { x: 23, y: 4 },
    facing: 'down',
    outfit: 'moletom',
    cardIds: idsOf(aprendizadoCards),
    busyLine: 'Pratique o que viu lá fora. Depois a gente continua.',
  },
  {
    id: 'duda',
    name: 'Duda',
    role: 'Colega de trabalho',
    position: { x: 9, y: 26 },
    facing: 'down',
    outfit: 'jaqueta',
    cardIds: idsOf(dilemaCards),
    busyLine: 'Me deixa terminar o café. Fale com mais alguém e volte.',
  },
  {
    id: 'zero',
    name: 'Zero',
    role: 'Frequentador do fliperama',
    position: { x: 23, y: 29 },
    facing: 'up',
    outfit: 'capuz',
    cardIds: idsOf(tentacaoCards),
    busyLine: 'Agora não. Circule um pouco e volte.',
  },
  {
    id: 'caio',
    name: 'Caio',
    role: 'Organizador do coworking',
    position: { x: 36, y: 26 },
    facing: 'up',
    outfit: 'terno',
    cardIds: idsOf(oportunidadeCards, conviteCards),
    busyLine: 'Estou numa ligação. Converse com outra pessoa e passe aqui depois.',
  },
  {
    id: 'renan',
    name: 'Renan',
    role: 'Recepcionista',
    position: { x: 53, y: 7 },
    facing: 'down',
    outfit: 'recepcaoBanco',
    cardIds: idsOf(recepcaoBancoCards),
    busyLine: 'Preciso atender a fila. Resolva outra coisa e volte mais tarde.',
  },
  {
    id: 'sonia',
    name: 'Sônia',
    role: 'Segurança',
    position: { x: 51, y: 10 },
    facing: 'right',
    outfit: 'segurancaBanco',
    cardIds: idsOf(portariaBancoCards),
    busyLine: 'Tudo tranquilo na portaria. Se algo mudar, eu aviso.',
  },
  {
    id: 'livia',
    name: 'Lívia',
    role: 'Recepcionista',
    position: { x: 53, y: 27 },
    facing: 'up',
    outfit: 'recepcaoClinica',
    cardIds: idsOf(recepcaoClinicaCards),
    busyLine: 'A sala de espera encheu. Fale com mais alguém e volte.',
  },
  {
    id: 'atila',
    name: 'Átila',
    role: 'Segurança',
    position: { x: 51, y: 23 },
    facing: 'right',
    outfit: 'segurancaClinica',
    cardIds: idsOf(portariaClinicaCards),
    busyLine: 'Vou começar a ronda agora. Passe aqui depois.',
  },
];
