export type Direction = 'up' | 'down' | 'left' | 'right';

/** Posição em blocos do mapa, não em pixels. O inteiro é o centro do bloco; frações ficam entre blocos. */
export interface Position {
  x: number;
  y: number;
}

export type Ground = 'grass' | 'path' | 'road' | 'wood' | 'tile' | 'metal' | 'concrete' | 'carpet';

/** Objetos que ocupam o bloco e impedem a passagem. */
export type SolidObject =
  | 'wall' | 'tree' | 'bush' | 'desk' | 'server' | 'bookshelf' | 'counter' | 'reception' | 'plant'
  | 'cart' | 'lamp' | 'crate' | 'arcade' | 'whiteboard' | 'fountain' | 'table' | 'sofa' | 'sign';

export interface Place {
  name: string;
  /** O que o lugar é, escrito na placa. Use até 20 caracteres. */
  description: string;
  /** Bloco esquerdo da placa, que ocupa dois. */
  sign: Position;
  /** Área interna, com paredes incluídas. */
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface WorldMap {
  width: number;
  height: number;
  /** Indexados por y * width + x. */
  ground: Ground[];
  objects: (SolidObject | null)[];
  places: Place[];
  spawn: Position;
}

export const OUTFIT_IDS = ['capuz', 'jaqueta', 'social', 'colete', 'moletom', 'terno'] as const;
export type OutfitId = (typeof OUTFIT_IDS)[number];
/** Uniformes de NPCs, que o jogador não pode escolher. */
export type UniformId = 'recepcaoBanco' | 'recepcaoClinica' | 'segurancaBanco' | 'segurancaClinica'
  | 'juridico' | 'financas' | 'conselho' | 'lanchonete' | 'ambulante' | 'fliperama' | 'tecnologia';
export type LookId = OutfitId | UniformId;

export interface Npc {
  id: string;
  name: string;
  role: string;
  position: Position;
  facing: Direction;
  outfit: LookId;
  /** Situações que este personagem pode apresentar. */
  cardIds: string[];
  /** Loja que atende, no lugar das situações. */
  shopId?: string;
  /** Vende algo que recupera a energia por pouco dinheiro. */
  sellsFood?: true;
  /** Oferece atalhos desonestos: o guia não sugere. */
  isTempter?: true;
  /** Cargo mínimo para ser recebido, com a resposta dada a quem ainda não chegou lá. */
  access?: { minLevel: number; refusal: string };
  /** Dito quando o jogador volta antes de falar com outra pessoa. */
  busyLine: string;
}
