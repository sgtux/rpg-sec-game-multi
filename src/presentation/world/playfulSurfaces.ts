import { CanvasTexture, RepeatWrapping, SRGBColorSpace } from 'three';
import { sequence } from './noise';
import { SURFACE_TILES, type SurfaceId } from './surfaces';

const SIZE = 512;
/** Lado de um bloco, em pontos. */
const TILE = SIZE / SURFACE_TILES;

type Context = CanvasRenderingContext2D;

function rounded(context: Context, color: string, x: number, y: number, width: number, height: number, radius: number) {
  context.fillStyle = color;
  context.beginPath();
  context.roundRect(x, y, width, height, radius);
  context.fill();
}

/** Peças de quinas redondas, com as cores alternadas. */
function pieces(context: Context, joint: string, colors: string[], width: number, height: number, offset = 0) {
  context.fillStyle = joint;
  context.fillRect(0, 0, SIZE, SIZE);
  for (let row = 0; row * height < SIZE; row++) {
    const shift = row % 2 ? offset * width : 0;
    const count = SIZE / width;
    for (let column = -1; column < count; column++) {
      // A peça cortada na borda repete a cor da que continua do outro lado.
      const color = colors[(((column + count) % count) * 3 + row * 2) % colors.length];
      rounded(context, color, column * width + shift + 3, row * height + 3, width - 6, height - 6, 10);
    }
  }
}

/** Manchas redondas longe das bordas, para a textura emendar. */
function spots(context: Context, base: string, color: string, count: number, radius: number, seed: number) {
  const random = sequence(seed);
  context.fillStyle = base;
  context.fillRect(0, 0, SIZE, SIZE);
  context.fillStyle = color;
  for (let i = 0; i < count; i++) {
    const size = radius * (0.6 + random() * 0.6);
    const at = () => size + random() * (SIZE - size * 2);
    context.beginPath();
    context.ellipse(at(), at(), size, size * 0.7, 0, 0, Math.PI * 2);
    context.fill();
  }
}

const PAINTERS: Record<SurfaceId, (context: Context) => void> = {
  grass: (context) => spots(context, '#8fd45f', '#9ee06c', 16, 60, 11),
  path: (context) => pieces(context, '#e8c78f', ['#ffe6b3', '#ffdda0', '#fff0cc'], TILE, TILE / 2, 0.5),
  road: (context) => spots(context, '#8a8fc4', '#9297cb', 10, 50, 31),
  wood: (context) => pieces(context, '#d9964f', ['#f4b96f', '#ffc885', '#f7c07a'], TILE * 2, TILE / 2, 0.5),
  tile: (context) => pieces(context, '#a9dcd6', ['#e4fbf5', '#c9f2ea'], TILE / 2, TILE / 2),
  metal: (context) => pieces(context, '#8fb4ea', ['#c4dcff', '#b3d1ff', '#d3e6ff'], TILE, TILE),
  concrete: (context) => pieces(context, '#b9a6e8', ['#e4d9ff', '#d8caff', '#eee6ff'], TILE, TILE),
  carpet: (context) => {
    pieces(context, '#7ec3f2', ['#9ad5fb', '#8dcdf7'], TILE, TILE);
  },
  // Quase branca: cada lugar pinta a sua parede.
  brick: (context) => pieces(context, '#d9d3e6', ['#ffffff', '#f6f2fc', '#fbf9ff'], TILE / 2, TILE / 4, 0.5),
};

export function playfulTexture(id: SurfaceId): CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = SIZE;
  PAINTERS[id](canvas.getContext('2d')!);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.wrapS = texture.wrapT = RepeatWrapping;
  texture.anisotropy = 8;
  return texture;
}
