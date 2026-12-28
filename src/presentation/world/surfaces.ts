import {
  DataTexture, LinearFilter, LinearMipmapLinearFilter, NoColorSpace, RepeatWrapping, SRGBColorSpace, type ColorSpace,
} from 'three';
import type { Ground } from '@/domain/entities/World';
import { hash, noiseField } from './noise';

/** Cada textura cobre 4×4 blocos e se repete. */
export const SURFACE_TILES = 4;
const SIZE = 512;

export type SurfaceId = Ground | 'brick';

/** Cor em sRGB, altura (para o relevo) e aspereza de um ponto, todos de 0 a 1. */
interface Sample {
  r: number;
  g: number;
  b: number;
  height: number;
  rough: number;
}

export interface Surface {
  map: DataTexture;
  normalMap: DataTexture;
  roughnessMap: DataTexture;
}

type Rgb = [number, number, number];
const clamp = (value: number) => Math.min(1, Math.max(0, value));
const smooth = (from: number, to: number, value: number) => {
  const t = clamp((value - from) / (to - from));
  return t * t * (3 - 2 * t);
};
const mod = (value: number, size: number) => ((value % size) + size) % size;

function paint(out: Sample, [r, g, b]: Rgb, shade: number, height: number, rough: number) {
  out.r = r * shade;
  out.g = g * shade;
  out.b = b * shade;
  out.height = height;
  out.rough = rough;
}

const mix = (a: Rgb, b: Rgb, t: number): Rgb => [
  a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t,
];

/** Peças retangulares desencontradas: distância até a junta e um sorteio por peça. */
function blocks(x: number, y: number, width: number, height: number, offset: number, seed: number) {
  const row = Math.floor(y / height);
  const shifted = x + (row % 2 ? offset * width : 0);
  const column = Math.floor(shifted / width);
  const dx = mod(shifted, width);
  const dy = mod(y, height);
  const edge = Math.min(dx, width - dx, dy, height - dy);
  const columns = Math.round(SURFACE_TILES / width);
  return { edge, tint: hash(mod(column, columns), row, seed), row, dx, dy };
}

/** `x` e `y` em blocos, de 0 a 4; `i` é o índice do ponto nos campos de ruído. */
type Painter = (out: Sample, x: number, y: number, i: number) => void;
const noise = (cellsX: number, cellsY: number, octaves: number, seed: number) =>
  noiseField(SIZE, cellsX, cellsY, octaves, seed);

/** Cada superfície prepara seus ruídos e devolve quem pinta um ponto. */
const PAINTERS: Record<SurfaceId, () => Painter> = {
  grass() {
    const [patches, blades, soils] = [noise(4, 4, 4, 11), noise(90, 90, 2, 12), noise(6, 6, 4, 13)];
    return (out, _x, _y, i) => {
      const soil = smooth(0.56, 0.72, soils[i]);
      const green = mix([0.15, 0.23, 0.09], [0.26, 0.33, 0.13], patches[i]);
      paint(out, mix(green, [0.24, 0.18, 0.12], soil * 0.75), 0.65 + blades[i] * 0.7, blades[i] * 0.6 + patches[i] * 0.4, 0.95);
    };
  },
  path() {
    const [wear, wet] = [noise(24, 24, 4, 22), noise(3, 3, 3, 23)];
    return (out, x, y, i) => {
      const { edge, tint } = blocks(x, y, 0.5, 0.25, 0.5, 21);
      const stone = smooth(0.002, 0.034, edge + (wear[i] - 0.5) * 0.016);
      const damp = smooth(0.5, 0.66, wet[i]);
      const color = mix([0.38, 0.37, 0.36], [0.51, 0.48, 0.45], tint);
      paint(
        out, mix([0.17, 0.165, 0.16], color, stone), (0.72 + wear[i] * 0.5) * (1 - damp * 0.22),
        stone * (0.75 + tint * 0.12) + wear[i] * 0.2, 0.9 - damp * 0.4 * stone,
      );
    };
  },
  road() {
    const [grain, patches, cracks, wet] = [noise(128, 128, 2, 31), noise(5, 5, 4, 32), noise(7, 7, 5, 33), noise(3, 3, 3, 34)];
    return (out, _x, _y, i) => {
      const crack = 1 - smooth(0.002, 0.012, Math.abs(cracks[i] - 0.5));
      // Poças: baixas, escuras e lisas, para refletirem as luzes.
      const puddle = smooth(0.56, 0.64, wet[i]);
      const shade = (0.7 + grain[i] * 0.5 + patches[i] * 0.25) * (1 - crack * 0.5) * (1 - puddle * 0.45);
      paint(out, [0.2, 0.205, 0.225], shade, (grain[i] * 0.35 + 0.4 - crack * 0.4) * (1 - puddle), 0.9 - puddle * 0.8);
    };
  },
  wood() {
    const grains = noise(6, 96, 4, 42);
    return (out, x, y, i) => {
      const { edge, tint, row } = blocks(x, y, 2, 0.25, 0.37, 41);
      // Cada tábua usa um pedaço diferente do veio.
      const grain = grains[(i + row * 67 * SIZE) % grains.length];
      const plank = smooth(0.002, 0.016, edge);
      const color = mix([0.3, 0.18, 0.1], [0.47, 0.3, 0.17], tint * 0.6 + grain * 0.4);
      paint(out, color, (0.65 + grain * 0.55) * (0.3 + plank * 0.7), plank * 0.7 + grain * 0.12, 0.46 + grain * 0.25);
    };
  },
  tile() {
    const veins = noise(5, 5, 5, 52);
    return (out, x, y, i) => {
      const { edge, tint } = blocks(x, y, 0.5, 0.5, 0, 51);
      const slab = smooth(0.003, 0.018, edge);
      const vein = 1 - smooth(0, 0.05, Math.abs(veins[i] - 0.5));
      const color = mix([0.5, 0.53, 0.55], [0.6, 0.62, 0.63], tint);
      paint(out, mix([0.28, 0.29, 0.3], color, slab), 1 - vein * 0.13, slab, 0.8 - slab * 0.5);
    };
  },
  metal() {
    const brush = noise(8, 160, 2, 62);
    return (out, x, y, i) => {
      const { edge, tint, dx, dy } = blocks(x, y, 1, 1, 0, 61);
      const panel = smooth(0.004, 0.034, edge);
      const hole = Math.hypot(mod(dx, 0.125) - 0.0625, mod(dy, 0.125) - 0.0625);
      const vented = tint > 0.55 && edge > 0.16 ? 1 - smooth(0.02, 0.036, hole) : 0;
      paint(
        out, mix([0.3, 0.33, 0.38], [0.37, 0.4, 0.45], tint), (0.82 + brush[i] * 0.26) * (0.4 + panel * 0.6) * (1 - vented * 0.85),
        panel * (1 - vented * 0.6), 0.5 + brush[i] * 0.16 + vented * 0.3 + (1 - panel) * 0.3,
      );
    };
  },
  concrete() {
    const [stains, grain, wet] = [noise(5, 5, 5, 72), noise(90, 90, 2, 73), noise(3, 3, 3, 74)];
    return (out, x, y, i) => {
      const { edge, tint } = blocks(x, y, 1, 1, 0, 71);
      const slab = smooth(0.002, 0.026, edge);
      const damp = smooth(0.54, 0.7, wet[i]);
      paint(
        out, mix([0.36, 0.355, 0.36], [0.45, 0.44, 0.435], tint), (0.7 + stains[i] * 0.3 + grain[i] * 0.16) * (0.5 + slab * 0.5) * (1 - damp * 0.12),
        slab * 0.7 + grain[i] * 0.12, 0.88 - damp * 0.42 * slab,
      );
    };
  },
  carpet() {
    const fibers = noise(170, 170, 1, 82);
    return (out, x, y, i) => {
      const { edge, tint } = blocks(x, y, 1, 1, 0, 81);
      const seam = smooth(0, 0.014, edge);
      paint(out, mix([0.19, 0.215, 0.265], [0.225, 0.25, 0.305], tint), (0.78 + fibers[i] * 0.4) * (0.82 + seam * 0.18), fibers[i] * 0.6, 0.98);
    };
  },
  brick() {
    const [grain, soot] = [noise(40, 40, 4, 92), noise(3, 3, 4, 93)];
    return (out, x, y, i) => {
      const { edge, tint } = blocks(x, y, 0.25, 0.125, 0.5, 91);
      const face = smooth(0.001, 0.016, edge + (grain[i] - 0.5) * 0.01);
      const color = mix([0.31, 0.175, 0.14], [0.45, 0.28, 0.22], tint);
      paint(out, mix([0.32, 0.3, 0.28], color, face), (0.65 + grain[i] * 0.5) * (0.65 + soot[i] * 0.5), face * 0.8 + grain[i] * 0.2, 0.92);
    };
  },
};

/** Força do relevo de cada superfície. */
const RELIEF: Record<SurfaceId, number> = {
  grass: 2.5, path: 3, road: 2.5, wood: 2, tile: 1.2, metal: 2, concrete: 1.8, carpet: 1, brick: 3,
};

function toTexture(data: Uint8Array, colorSpace: ColorSpace): DataTexture {
  const texture = new DataTexture(data, SIZE, SIZE);
  texture.colorSpace = colorSpace;
  texture.wrapS = texture.wrapT = RepeatWrapping;
  texture.magFilter = LinearFilter;
  texture.minFilter = LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

function createSurface(id: SurfaceId): Surface {
  const color = new Uint8Array(SIZE * SIZE * 4);
  const normal = new Uint8Array(SIZE * SIZE * 4);
  const rough = new Uint8Array(SIZE * SIZE * 4);
  const heights = new Float32Array(SIZE * SIZE);
  const paintPoint = PAINTERS[id]();
  const sample: Sample = { r: 0, g: 0, b: 0, height: 0, rough: 1 };
  for (let i = 0; i < heights.length; i++) {
    const x = (i % SIZE) / SIZE;
    const y = Math.floor(i / SIZE) / SIZE;
    paintPoint(sample, x * SURFACE_TILES, y * SURFACE_TILES, i);
    heights[i] = sample.height;
    const at = i * 4;
    color[at] = clamp(sample.r) * 255;
    color[at + 1] = clamp(sample.g) * 255;
    color[at + 2] = clamp(sample.b) * 255;
    rough[at] = rough[at + 2] = 255;
    rough[at + 1] = clamp(sample.rough) * 255;
    color[at + 3] = rough[at + 3] = normal[at + 3] = 255;
  }
  const relief = RELIEF[id];
  for (let y = 0; y < SIZE; y++) {
    const row = y * SIZE;
    const above = ((y + 1) % SIZE) * SIZE;
    const below = ((y + SIZE - 1) % SIZE) * SIZE;
    for (let x = 0; x < SIZE; x++) {
      const nx = (heights[row + ((x + SIZE - 1) % SIZE)] - heights[row + ((x + 1) % SIZE)]) * relief;
      const ny = (heights[below + x] - heights[above + x]) * relief;
      const scale = 127.5 / Math.sqrt(nx * nx + ny * ny + 1);
      const at = (row + x) * 4;
      normal[at] = nx * scale + 127.5;
      normal[at + 1] = ny * scale + 127.5;
      normal[at + 2] = scale + 127.5;
    }
  }
  return {
    map: toTexture(color, SRGBColorSpace),
    normalMap: toTexture(normal, NoColorSpace),
    roughnessMap: toTexture(rough, NoColorSpace),
  };
}

const cache = new Map<SurfaceId, Surface>();

/** Texturas geradas em código, uma vez por visita. */
export function surface(id: SurfaceId): Surface {
  let found = cache.get(id);
  if (!found) cache.set(id, (found = createSurface(id)));
  return found;
}
