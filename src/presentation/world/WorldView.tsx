import { useEffect, useImperativeHandle, useRef, useState, type Ref } from 'react';
import type { ChatLine, CityConnection } from '@/application/ports/CityGateway';
import type { GameState } from '@/domain/entities/GameState';
import type { Npc, WorldMap } from '@/domain/entities/World';
import { CityScene } from './CityScene';

export interface WorldHandle {
  goToNpc: (npc: Npc, running?: boolean) => void;
  showLine: (line: ChatLine) => void;
}

interface Props {
  connection: CityConnection;
  map: WorldMap;
  npcs: Npc[];
  game: GameState;
  ref?: Ref<WorldHandle>;
}

/** Hospeda a cena 3D dentro do React. */
export default function WorldView({ connection, map, npcs, game, ref }: Props) {
  const parentRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<CityScene | null>(null);
  const gameRef = useRef(game);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let scene: CityScene;
    try {
      scene = new CityScene({ parent: parentRef.current!, connection, map, npcs });
    } catch (error) {
      console.error('Não foi possível abrir a cena 3D:', error);
      setFailed(true);
      return;
    }
    scene.setGame(gameRef.current);
    sceneRef.current = scene;
    return () => {
      sceneRef.current = null;
      scene.dispose();
    };
  }, [connection, map, npcs]);

  useEffect(() => {
    gameRef.current = game;
    sceneRef.current?.setGame(game);
  }, [game]);

  useImperativeHandle(ref, () => ({
    goToNpc: (npc, running) => sceneRef.current?.goToNpc(npc, running),
    showLine: (line) => sceneRef.current?.showLine(line),
  }), []);

  return (
    <div ref={parentRef} className={failed ? 'world loading' : 'world'}>
      {failed && <p>Este navegador não abriu a cena 3D. Ative a aceleração de hardware e recarregue a página.</p>}
    </div>
  );
}
