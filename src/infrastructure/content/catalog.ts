import type { GameCatalog } from '@/domain/entities/GameCatalog';
import { cards } from './cards';
import { comics } from './comics';
import { endings } from './endings';
import { items } from './items';
import { finalRoles, levels } from './levels';
import { origins } from './origins';
import { terminals } from './terminals';

export const catalog: GameCatalog = { cards, comics, terminals, items, levels, origins, finalRoles, endings };
