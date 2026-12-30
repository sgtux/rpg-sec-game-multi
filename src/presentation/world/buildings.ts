import { BoxGeometry, Group, Mesh, type BufferGeometry } from 'three';
import type { Place, WorldMap } from '@/domain/entities/World';
import { finishMaterials, surfaceMaterial } from './materials';
import { Model } from './Model';
import { isPlayful } from './style';
import { SURFACE_TILES } from './surfaces';

const THICKNESS = 0.26;
const HIGH = 1.75;
/** As paredes do lado da câmera são baixas, para o interior ficar à vista. */
const LOW = 0.42;

/** Troca o uv de cada face pela posição no mundo: os tijolos emendam de um bloco ao outro. */
function useWorldUv(geometry: BufferGeometry) {
  const position = geometry.getAttribute('position');
  const normal = geometry.getAttribute('normal');
  const uv = geometry.getAttribute('uv');
  for (let i = 0; i < position.count; i++) {
    const [x, y, z] = [position.getX(i), position.getY(i), position.getZ(i)];
    const isSide = Math.abs(normal.getX(i)) > 0.5;
    uv.setXY(i, (isSide ? z : x) / SURFACE_TILES, y / SURFACE_TILES);
  }
}

/** Uma cor de parede por lugar, para o jogador se orientar. */
const CANDY = ['#ffb3a7', '#ffd98a', '#a9dcff', '#c9b8ff', '#a8e6c1', '#ffc2de', '#ffe08f', '#9fe3e0'];

export function createBuildings(map: WorldMap): Group {
  const bricks = new Model({ exact: true });
  const trim = new Model();
  const isWall = (x: number, y: number) => map.objects[y * map.width + x] === 'wall';

  const playful = isPlayful();
  let paint = '#ffffff';
  const coping = playful ? '#ffffff' : '#4b4a50';

  /** Trecho de parede entre dois pontos, com rufo no topo. */
  function wall(x0: number, z0: number, x1: number, z1: number, high: boolean) {
    const w = x1 - x0;
    const d = z1 - z0;
    const height = high ? HIGH : LOW;
    const center: [number, number, number] = [(x0 + x1) / 2, height / 2, (z0 + z1) / 2];
    const geometry = new BoxGeometry(w, height, d).translate(...center);
    useWorldUv(geometry);
    bricks.add('matte', paint, geometry);
    trim
      .box('matte', coping, [w + 0.05, playful ? 0.1 : 0.06, d + 0.05], [center[0], height, center[2]], { round: 0.012 })
      .box('matte', '#3b3a40', [w + 0.04, 0.1, d + 0.04], [center[0], 0, center[2]], { round: 0.01 });
  }

  function addWalls({ x, y, width, height }: Place) {
    const half = THICKNESS / 2;
    /** Sequências contínuas de parede ao longo de um lado; a porta interrompe. */
    const runs = (length: number, isSolid: (i: number) => boolean) => {
      const found: [number, number][] = [];
      let start = -1;
      for (let i = 0; i <= length; i++) {
        const solid = i < length && isSolid(i);
        if (solid && start < 0) start = i;
        if (!solid && start >= 0) {
          found.push([start, i]);
          start = -1;
        }
      }
      return found;
    };
    for (const side of [0, height - 1]) {
      const z = y + side + 0.5;
      for (const [from, to] of runs(width, (i) => isWall(x + i, y + side))) {
        const x0 = from === 0 ? x + 0.5 - half : x + from;
        const x1 = to === width ? x + width - 0.5 + half : x + to;
        wall(x0, z - half, x1, z + half, side === 0);
        // Batentes da porta.
        const postHeight = (side === 0 ? HIGH : LOW) + 0.12;
        if (from > 0) trim.box('wood', '#6b4228', [0.12, postHeight, THICKNESS + 0.1], [x0, 0, z]);
        if (to < width) trim.box('wood', '#6b4228', [0.12, postHeight, THICKNESS + 0.1], [x1, 0, z]);
      }
    }
    for (const side of [0, width - 1]) {
      const cx = x + side + 0.5;
      wall(cx - half, y + 0.5 + half, cx + half, y + height - 0.5 - half, side === 0);
    }
    // Calçada junto à parede: cobre a sobra de piso interno do lado de fora.
    const outside = 0.5 - half;
    const plinth = (x0: number, z0: number, x1: number, z1: number) =>
      trim.box('matte', '#5c5a5a', [x1 - x0, 0.05, z1 - z0], [(x0 + x1) / 2, -0.005, (z0 + z1) / 2], { round: 0.012 });
    for (const side of [0, height - 1]) {
      const z0 = side === 0 ? y : y + height - outside;
      for (const [from, to] of runs(width, (i) => isWall(x + i, y + side))) plinth(x + from, z0, x + to, z0 + outside);
    }
    plinth(x, y + outside, x + outside, y + height - outside);
    plinth(x + width - outside, y + outside, x + width, y + height - outside);

    // Janelas nas paredes altas.
    const pane = (cx: number, cz: number, alongX: boolean) => {
      const size = (length: number, tall: number, depth: number): [number, number, number] =>
        alongX ? [length, tall, depth] : [depth, tall, length];
      trim
        .box('matte', '#2a2c33', size(0.92, 0.78, THICKNESS + 0.06), [cx, 0.72, cz], { round: 0.01 })
        .box('glow', playful ? '#ffb01f' : '#2c4a6e', size(0.8, 0.66, THICKNESS + 0.075), [cx, 0.78, cz], { round: 0, power: 0.75 })
        .box('matte', '#2a2c33', size(0.035, 0.66, THICKNESS + 0.09), [cx, 0.78, cz], { round: 0 })
        .box('matte', '#2a2c33', size(0.8, 0.035, THICKNESS + 0.09), [cx, 1.09, cz], { round: 0 });
    };
    for (let i = 2; i < width - 1; i += 3) {
      const inFront = map.objects[(y + 1) * map.width + x + i];
      const covered = inFront === 'whiteboard' || inFront === 'bookshelf';
      if (isWall(x + i, y) && isWall(x + i - 1, y) && isWall(x + i + 1, y) && !covered) pane(x + i + 0.5, y + 0.5, true);
    }
    for (let j = 2; j < height - 1; j += 3) pane(x + 0.5, y + j + 0.5, false);
  }

  map.places.forEach((place, i) => {
    if (playful) paint = CANDY[i % CANDY.length];
    addWalls(place);
  });
  const group = new Group();
  const addMesh = (geometry: BufferGeometry, material: Mesh['material']) => {
    const mesh = new Mesh(geometry, material);
    mesh.castShadow = mesh.receiveShadow = true;
    group.add(mesh);
  };
  for (const geometry of bricks.build().values()) addMesh(geometry, surfaceMaterial('brick', { cutout: true }));
  for (const [finish, geometry] of trim.build()) addMesh(geometry, finishMaterials()[finish]);
  return group;
}
