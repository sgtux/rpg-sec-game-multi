import type { GameCatalog } from '@/domain/entities/GameCatalog';
import { cards } from './cards';
import { comics } from './comics';
import { crisis } from './crisis';
import { endings } from './endings';
import { exercises } from './exercises';
import { items } from './items';
import { lessons } from './lessons';
import { glossary, sources } from './lessons/sources';
import { finalRoles, levels } from './levels';
import { origins } from './origins';
import { products, shops } from './shops';
import { terminals } from './terminals';

export const catalog: GameCatalog = {
  cards, comics, terminals, exercises, lessons, sources, glossary, products, shops, crisis,
  items, levels, origins, finalRoles, endings,
};
