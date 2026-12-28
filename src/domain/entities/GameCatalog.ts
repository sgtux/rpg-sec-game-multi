import type { Card } from './Card';
import type { CareerPath, Ending, Level, Origin, OriginId } from './Career';
import type { ComicPanel } from './Comic';
import type { Item, ItemId } from './Item';
import type { TerminalTask } from './Terminal';

/** Todo o conteúdo do jogo. As regras só conhecem este contrato, não de onde os dados vêm. */
export interface GameCatalog {
  cards: Card[];
  /** Quadrinhos de cada carta, pelo id. Carta sem tira usa a ilustração do seu ícone. */
  comics: Record<string, ComicPanel[]>;
  /** Tarefas de terminal, pelo id usado nas opções das cartas. */
  terminals: Record<string, TerminalTask>;
  items: Record<ItemId, Item>;
  levels: Level[];
  origins: Record<OriginId, Origin>;
  /** Cargo exibido no último nível, conforme o rumo da carreira. */
  finalRoles: Record<CareerPath, string>;
  endings: Record<CareerPath | 'arrested', Ending>;
}
