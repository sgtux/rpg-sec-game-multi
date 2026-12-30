import { useEffect, useRef } from 'react';
import type { CityConnection } from '@/application/ports/CityGateway';
import type { Ground, Npc, WorldMap } from '@/domain/entities/World';
import { useFeature } from '../features';

const SCALE = 10;
type Colors = Record<Ground | 'wall' | 'tree' | 'npc' | 'player' | 'outline', string>;
const REALISTIC: Colors = {
  grass: '#2f4f2a', path: '#7d7a78', road: '#3a3c46', wood: '#8a6242', tile: '#9aa7ad',
  metal: '#566070', concrete: '#66626e', carpet: '#495a78',
  wall: '#15171d', tree: '#1d3319', npc: '#8fd0ea', player: '#8fe0a0', outline: '#07090d',
};
const PLAYFUL: Colors = {
  grass: '#2f7a5a', path: '#a8794f', road: '#3b3a7d', wood: '#b9763f', tile: '#4f9c9c',
  metal: '#5273b8', concrete: '#6d5bb5', carpet: '#3f78b8',
  wall: '#14122f', tree: '#1f5a43', npc: '#ffc93c', player: '#ff7ab6', outline: '#14122f',
};

export function Minimap({ connection, map, npcs }: { connection: CityConnection; map: WorldMap; npcs: Npc[] }) {
  const colors = useFeature('layoutInfantil') ? PLAYFUL : REALISTIC;
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const context = canvasRef.current!.getContext('2d')!;
    const background = document.createElement('canvas');
    background.width = map.width * SCALE;
    background.height = map.height * SCALE;
    const base = background.getContext('2d')!;
    map.ground.forEach((ground, i) => {
      const object = map.objects[i];
      base.fillStyle = object === 'wall' || object === 'tree' ? colors[object] : colors[ground];
      base.fillRect((i % map.width) * SCALE, Math.floor(i / map.width) * SCALE, SCALE, SCALE);
    });

    function dot(color: string, x: number, y: number, size: number) {
      context.beginPath();
      context.arc((x + 0.5) * SCALE, (y + 0.5) * SCALE, size, 0, Math.PI * 2);
      context.fillStyle = color;
      context.fill();
      context.lineWidth = 2;
      context.strokeStyle = colors.outline;
      context.stroke();
    }
    function draw() {
      context.drawImage(background, 0, 0);
      for (const npc of npcs) dot(colors.npc, npc.position.x, npc.position.y, 6);
      for (const player of connection.players().values()) {
        if (player.id !== connection.selfId) dot(colors.player, player.x, player.y, 6);
      }
      const self = connection.players().get(connection.selfId);
      if (self) dot('#ffffff', self.x, self.y, 8);
    }
    draw();
    const interval = setInterval(draw, 66);
    return () => clearInterval(interval);
  }, [colors, connection, map, npcs]);

  return (
    <canvas
      ref={canvasRef}
      className="minimap"
      width={map.width * SCALE}
      height={map.height * SCALE}
      role="img"
      aria-label="Mapa da cidade"
    />
  );
}
