import type { ReactNode } from 'react';
import type { CityConnection } from '@/application/ports/CityGateway';
import type { GameState } from '@/domain/entities/GameState';
import type { Npc, WorldMap } from '@/domain/entities/World';
import type { LoggedLine } from '../hooks/useCity';

export type DialogId = 'notebook' | 'crisis';

/** O que qualquer arranjo da tela da cidade recebe. As janelas e as regras ficam em CityScreen. */
export interface LayoutProps {
  connection: CityConnection;
  game: GameState;
  map: WorldMap;
  npcs: Npc[];
  lines: LoggedLine[];
  /** A cena 3D, já montada. */
  world: ReactNode;
  onGoToNpc: (npc: Npc, running: boolean) => void;
  onOpen: (dialog: DialogId) => void;
  onLeave: () => void;
}
