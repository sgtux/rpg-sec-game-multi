import { BufferAttribute, BufferGeometry, Group, Mesh } from 'three';
import type { Ground, Position, WorldMap } from '@/domain/entities/World';
import { finishMaterials, surfaceMaterial } from './materials';
import { Model } from './Model';
import { fbm } from './noise';
import { isPlayful } from './style';
import { SURFACE_TILES } from './surfaces';

/** Blocos desenhados além do mapa, para a cidade não acabar num corte. */
export const BORDER = 16;
const ROAD_DEPTH = 0.07;

/** Fora do mapa, repete o bloco da borda: ruas e gramados seguem até a névoa. */
export function groundAt(map: WorldMap, x: number, y: number): Ground {
  const column = Math.min(map.width - 1, Math.max(0, x));
  const row = Math.min(map.height - 1, Math.max(0, y));
  return map.ground[row * map.width + column];
}

export const floorHeight = (map: WorldMap, { x, y }: Position) => (groundAt(map, x, y) === 'road' ? -ROAD_DEPTH : 0);

class Quads {
  private readonly positions: number[] = [];
  private readonly uvs: number[] = [];
  private readonly colors: number[] = [];

  add(x: number, z: number, height: number, shade: (x: number, z: number) => number) {
    const corners = [[0, 0], [0, 1], [1, 1], [0, 0], [1, 1], [1, 0]];
    for (const [i, j] of corners) {
      this.positions.push(x + i, height, z + j);
      this.uvs.push((x + i) / SURFACE_TILES, -(z + j) / SURFACE_TILES);
      const light = shade(x + i, z + j);
      this.colors.push(light, light, light);
    }
  }

  build() {
    const geometry = new BufferGeometry();
    geometry.setAttribute('position', new BufferAttribute(new Float32Array(this.positions), 3));
    geometry.setAttribute('uv', new BufferAttribute(new Float32Array(this.uvs), 2));
    geometry.setAttribute('color', new BufferAttribute(new Float32Array(this.colors), 3));
    geometry.computeVertexNormals();
    return geometry;
  }
}

/** Variação larga de tom, que esconde a repetição da textura. */
const shadeAt = (x: number, z: number) => 0.72 + 0.56 * fbm((x + BORDER) / 96, (z + BORDER) / 96, 16, 16, 2, 5);

export function createGround(map: WorldMap): Group {
  const group = new Group();
  const quads = new Map<Ground, Quads>();
  const details = new Model();
  const shade = isPlayful() ? () => 1 : shadeAt;
  const isRoad = (x: number, y: number) => groundAt(map, x, y) === 'road';

  for (let y = -BORDER; y < map.height + BORDER; y++) {
    for (let x = -BORDER; x < map.width + BORDER; x++) {
      const kind = groundAt(map, x, y);
      if (!quads.has(kind)) quads.set(kind, new Quads());
      quads.get(kind)!.add(x, y, floorHeight(map, { x, y }), shade);
      if (kind !== 'road') continue;

      // Meio-fio em volta da rua.
      const curb = (w: number, d: number, cx: number, cz: number) =>
        details.box('matte', '#8d8a85', [w, ROAD_DEPTH + 0.045, d], [cx, -ROAD_DEPTH, cz], { round: 0.012 });
      if (!isRoad(x, y - 1)) curb(1, 0.13, x + 0.5, y + 0.02);
      if (!isRoad(x, y + 1)) curb(1, 0.13, x + 0.5, y + 0.98);
      if (!isRoad(x - 1, y)) curb(0.13, 1, x + 0.02, y + 0.5);
      if (!isRoad(x + 1, y)) curb(0.13, 1, x + 0.98, y + 0.5);
      const isMiddle = isRoad(x, y - 2) && !isRoad(x, y - 3);
      if (isMiddle && x % 2) {
        details.box('matte', '#b59f55', [0.95, 0.008, 0.09], [x + 0.5, -ROAD_DEPTH, y], { round: 0 });
      }
    }
  }
  for (const [kind, tiles] of quads) {
    const mesh = new Mesh(tiles.build(), surfaceMaterial(kind));
    mesh.receiveShadow = true;
    group.add(mesh);
  }
  for (const [finish, geometry] of details.build()) {
    const mesh = new Mesh(geometry, finishMaterials()[finish]);
    mesh.receiveShadow = true;
    group.add(mesh);
  }
  return group;
}
