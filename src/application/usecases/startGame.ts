import type { OriginId } from '@/domain/entities/Career';
import type { GameCatalog } from '@/domain/entities/GameCatalog';
import type { GameState } from '@/domain/entities/GameState';
import type { OutfitId } from '@/domain/entities/World';
import type { GameDuration } from '@/domain/rules';
import { addLog } from '@/domain/services/log';
import { createCharacter } from '@/domain/services/newGame';

export const DEFAULT_PLAYER_NAME = 'Elliot Alderson';
export const MAX_NAME_LENGTH = 18;

export interface NewGameInput {
  playerName: string;
  originId: OriginId;
  maxWeeks: GameDuration;
  outfit: OutfitId;
}

/** Remove caracteres de controle e invisíveis, que serviriam para imitar outro jogador. */
export const cleanName = (name: string) =>
  name.replace(/[\p{C}\s]+/gu, ' ').trim().slice(0, MAX_NAME_LENGTH).trim() || DEFAULT_PLAYER_NAME;

export function startGame(input: NewGameInput, catalog: GameCatalog): GameState {
  const name = cleanName(input.playerName);
  const character = createCharacter(name, input.originId, input.maxWeeks, catalog);
  const origin = catalog.origins[input.originId];
  return {
    ...addLog(character, `Começou como ${catalog.levels[0].name} (${origin.name})`),
    scene: { type: 'city' },
  };
}
