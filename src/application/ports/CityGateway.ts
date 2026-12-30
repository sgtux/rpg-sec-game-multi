import type { CrisisRole, CrisisView } from '@/domain/entities/Crisis';
import type { GameState } from '@/domain/entities/GameState';
import type { OutfitId, Position } from '@/domain/entities/World';
import type { NewGameInput } from '../usecases/startGame';

/** O que todos na cidade veem de um jogador. Dinheiro, moral e procurado ficam de fora. */
export interface VisiblePlayer extends Position {
  id: string;
  name: string;
  outfit: OutfitId;
  /** Ângulo para onde olha; ver `headingOf`. */
  heading: number;
  /** Instante desta posição, em milissegundos do relógio de quem andou. */
  at: number;
  /** Está com uma situação aberta. */
  busy: boolean;
  /** Último movimento processado pelo servidor. */
  ack: number;
}

export interface ChatLine {
  /** Id do jogador ou do NPC; ausente nos avisos do sistema. */
  speakerId?: string;
  speaker?: string;
  text: string;
}

export type DisconnectReason = 'lost' | 'replaced';

export interface CityListeners {
  onGame: (game: GameState) => void;
  onChat: (line: ChatLine) => void;
  /** Simulação de crise da cidade, ou null se não houver. */
  onCrisis: (crisis: CrisisView | null) => void;
  onDisconnect: (reason: DisconnectReason) => void;
}

/** Ligação de um jogador com a cidade. A decisão final é sempre do servidor. */
export interface CityConnection {
  selfId: string;
  players(): Map<string, VisiblePlayer>;
  listen(listeners: CityListeners): void;
  /** `at` é o instante em milissegundos, para os outros verem o movimento no ritmo em que aconteceu. */
  move(position: Position, heading: number, sequence: number, at: number): void;
  talk(npcId: string): void;
  choose(index: number): void;
  /** Envia uma linha ao terminal simulado. */
  runCommand(line: string): void;
  prepare(): void;
  submitExercise(answers: number[]): void;
  buy(productId: string): void;
  joinCrisis(role: CrisisRole): void;
  leaveCrisis(): void;
  nextCrisisPhase(): void;
  answerCrisis(option: number): void;
  proceed(): void;
  say(text: string): void;
  leave(): void;
}

export interface CityGateway {
  /** Partida em andamento guardada no servidor para este navegador. */
  findSavedGame(): Promise<GameState | null>;
  enter(newGame?: NewGameInput): Promise<CityConnection>;
}
