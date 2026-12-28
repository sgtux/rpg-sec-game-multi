import type { GameState } from '@/domain/entities/GameState';
import type { OutfitId, Position } from '@/domain/entities/World';

export interface SavedPlayer {
  game: GameState;
  position: Position;
  outfit: OutfitId;
}

/** Porta de persistência dos personagens, no servidor. */
export interface PlayerRepository {
  load(accountId: string): Promise<SavedPlayer | null>;
  save(accountId: string, player: SavedPlayer): Promise<void>;
}
