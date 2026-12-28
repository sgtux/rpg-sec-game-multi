import { createContext, useContext } from 'react';
import type { GameCatalog } from '@/domain/entities/GameCatalog';

export const CatalogContext = createContext<GameCatalog | null>(null);

export function useCatalog(): GameCatalog {
  const catalog = useContext(CatalogContext);
  if (!catalog) throw new Error('useCatalog precisa estar dentro de CatalogContext');
  return catalog;
}
