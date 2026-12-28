import { useEffect, useRef } from 'react';
import type { CityConnection } from '@/application/ports/CityGateway';
import type { Ground, Npc, WorldMap } from '@/domain/entities/World';

const SCALE = 10;
const COLORS: Record<Ground, string> = {
  grass: '#2f4f2a', path: '#7d7a78', road: '#3a3c46', wood: '#8a6242', tile: '#9aa7ad',
  metal: '#566070', concrete: '#66626e', carpet: '#495a78',
};

export function Minimap({ connection, map, npcs }: { connection: CityConnection; map: WorldMap; npcs: Npc[] }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const context = canvasRef.current!.getContext('2d')!;
    const background = document.createElement('canvas');
    background.width = map.width * SCALE;
    background.height = map.height * SCALE;
    const base = background.getContext('2d')!;
    map.ground.forEach((ground, i) => {
      const object = map.objects[i];
      base.fillStyle = object === 'wall' ? '#15171d' : object === 'tree' ? '#1d3319' : COLORS[ground];
      base.fillRect((i % map.width) * SCALE, Math.floor(i / map.width) * SCALE, SCALE, SCALE);
    });

    function dot(color: string, x: number, y: number, size: number) {
      context.beginPath();
      context.arc((x + 0.5) * SCALE, (y + 0.5) * SCALE, size, 0, Math.PI * 2);
      context.fillStyle = color;
      context.fill();
      context.lineWidth = 2;
      context.strokeStyle = '#07090d';
      context.stroke();
    }
    function draw() {
      context.drawImage(background, 0, 0);
      for (const npc of npcs) dot('#8fd0ea', npc.position.x, npc.position.y, 6);
      for (const player of connection.players().values()) {
        if (player.id !== connection.selfId) dot('#8fe0a0', player.x, player.y, 6);
      }
      const self = connection.players().get(connection.selfId);
      if (self) dot('#ffffff', self.x, self.y, 8);
    }
    draw();
    const interval = setInterval(draw, 66);
    return () => clearInterval(interval);
  }, [connection, map, npcs]);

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
