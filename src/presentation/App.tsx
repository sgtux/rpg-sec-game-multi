import { useCallback, useEffect, useLayoutEffect, useRef } from 'react';
import type { ChatLine, CityGateway } from '@/application/ports/CityGateway';
import type { GameCatalog } from '@/domain/entities/GameCatalog';
import type { Npc, WorldMap } from '@/domain/entities/World';
import { CatalogContext } from './CatalogContext';
import { CityScreen } from './city/CityScreen';
import { useFeature } from './features';
import { useCity } from './hooks/useCity';
import { enterLandscape, leaveLandscape } from './landscape';
import { Intro } from './scenes/Intro';
import { moralColor } from './theme/moralColor';
import type { WorldHandle } from './world/WorldView';

interface Props {
  gateway: CityGateway;
  catalog: GameCatalog;
  map: WorldMap;
  npcs: Npc[];
}

export function App({ gateway, catalog, map, npcs }: Props) {
  const worldRef = useRef<WorldHandle>(null);
  const showLine = useCallback((line: ChatLine) => worldRef.current?.showLine(line), []);
  const city = useCity(gateway, showLine);
  const { connection, game } = city;
  const moral = game?.moral ?? 0;
  const isPlayful = useFeature('layoutInfantil');

  useLayoutEffect(() => {
    document.documentElement.dataset.layout = isPlayful ? 'infantil' : 'realista';
  }, [isPlayful]);

  useEffect(() => {
    document.documentElement.style.setProperty('--accent', `rgb(${moralColor(moral, isPlayful).join(',')})`);
  }, [moral, isPlayful]);

  return (
    <CatalogContext value={catalog}>
      {connection && game && (
        <CityScreen
          connection={connection}
          game={game}
          map={map}
          npcs={npcs}
          lines={city.lines}
          crisis={city.crisis}
          rollingSkill={city.rollingSkill}
          worldRef={worldRef}
          onGoToNpc={(npc, running) => worldRef.current?.goToNpc(npc, running)}
          onChoose={city.choose}
          onProceed={city.proceed}
          onLeave={() => {
            leaveLandscape();
            city.leave();
          }}
        />
      )}
      <Intro
        hidden={connection !== null && game !== null}
        lobby={city.lobby}
        notice={city.notice}
        savedGame={city.savedGame}
        onStart={(input) => {
          void enterLandscape();
          void city.enter(input);
        }}
        onContinue={() => {
          void enterLandscape();
          void city.enter();
        }}
        onRetry={() => void city.check()}
      />
    </CatalogContext>
  );
}
