import { useEffect, useState } from 'react';
import type { OutfitId } from '@/domain/entities/World';
import { useFeature } from '../features';

type Portraits = Partial<Record<OutfitId, string>>;

/** Retratos das aparências, no estilo atual. O 3D é baixado à parte; sem ele, a tela continua funcionando. */
export function usePortraits(): Portraits {
  const isPlayful = useFeature('layoutInfantil');
  const [portraits, setPortraits] = useState<Portraits>({});

  useEffect(() => {
    let active = true;
    import('../world/portraits')
      .then(({ drawPortraits }) => active && setPortraits(drawPortraits('all')))
      .catch((error: unknown) => console.warn('Sem retratos das aparências:', error));
    return () => {
      active = false;
    };
  }, [isPlayful]);

  return portraits;
}
