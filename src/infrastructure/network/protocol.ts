import type { ChatLine } from '@/application/ports/CityGateway';
import type { NewGameInput } from '@/application/usecases/startGame';
import type { CrisisRole, CrisisView } from '@/domain/entities/Crisis';
import type { GameState } from '@/domain/entities/GameState';

export const ROOM_NAME = 'cidade';
/** Prefixo do servidor, abaixo do caminho base do site. */
export const SERVER_PATH = '/gray-code-multi/server';
export const SAVED_GAME_PATH = '/api/partida';
/** Código de fechamento usado quando a mesma conta entra em outra aba. */
export const REPLACED_CODE = 4100;

export interface EnterOptions {
  /** Segredo aleatório deste navegador; identifica o personagem. */
  token: string;
  newGame?: NewGameInput;
}

export interface ClientMessages {
  ready: undefined;
  move: { x: number; y: number; heading: number; sequence: number; at: number };
  talk: { npcId: string };
  choose: { index: number };
  command: { line: string };
  prepare: undefined;
  submit: { answers: number[] };
  buy: { productId: string };
  crisisJoin: { role: CrisisRole };
  crisisLeave: undefined;
  crisisNext: undefined;
  crisisAnswer: { index: number };
  proceed: undefined;
  say: { text: string };
}

export interface ServerMessages {
  game: GameState;
  chat: ChatLine;
  /** Objeto vazio quando não há simulação, porque uma mensagem não pode ser nula. */
  crisis: { view?: CrisisView };
}
