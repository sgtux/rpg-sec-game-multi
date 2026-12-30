import {
  BufferAttribute, BufferGeometry, Color, IcosahedronGeometry, InstancedMesh, Object3D, Vector3,
} from 'three';
import type { WorldMap } from '@/domain/entities/World';
import { BORDER, groundAt } from './ground';
import { grassMaterial } from './materials';
import { Model } from './Model';
import { hash, sequence } from './noise';
import { isPlayful } from './style';

interface Blob {
  center: Vector3;
  radius: number;
}

/** Folhas soltas na superfície de algumas esferas, iluminadas como um volume só. */
function foliage(blobs: Blob[], count: number, size: number, dark: string, light: string, seed: number): BufferGeometry {
  const random = sequence(seed);
  const positions: number[] = [];
  const normals: number[] = [];
  const colors: number[] = [];
  const area = blobs.reduce((sum, { radius }) => sum + radius ** 2, 0);
  const lowest = Math.min(...blobs.map(({ center, radius }) => center.y - radius));
  const highest = Math.max(...blobs.map(({ center, radius }) => center.y + radius));
  const from = new Color(dark);
  const to = new Color(light);

  for (const { center, radius } of blobs) {
    const share = Math.round((count * radius ** 2) / area);
    for (let i = 0; i < share; i++) {
      const height = random() * 2 - 1;
      const angle = random() * Math.PI * 2;
      const ring = Math.sqrt(1 - height * height);
      const outward = new Vector3(Math.cos(angle) * ring, height, Math.sin(angle) * ring);
      const at = center.clone().addScaledVector(outward, radius * (0.8 + random() * 0.3));
      const along = new Vector3(random() - 0.5, random() - 0.7, random() - 0.5).normalize();
      const across = new Vector3().crossVectors(along, outward).normalize();
      const length = size * (0.7 + random() * 0.6);
      const tip = at.clone().addScaledVector(along, length);
      const middle = at.clone().addScaledVector(along, length * 0.45).addScaledVector(outward, length * 0.12);
      const left = middle.clone().addScaledVector(across, length * 0.32);
      const right = middle.clone().addScaledVector(across, -length * 0.32);
      const heightRatio = (at.y - lowest) / (highest - lowest);
      const color = from.clone().lerp(to, heightRatio * 0.7 + random() * 0.3);
      for (const corner of [at, left, tip, at, tip, right]) {
        positions.push(corner.x, corner.y, corner.z);
        normals.push(outward.x, outward.y * 0.8 + 0.3, outward.z);
        colors.push(color.r, color.g, color.b);
      }
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(new Float32Array(positions), 3));
  geometry.setAttribute('normal', new BufferAttribute(new Float32Array(normals), 3));
  geometry.setAttribute('uv', new BufferAttribute(new Float32Array((positions.length / 3) * 2), 2));
  geometry.setAttribute('color', new BufferAttribute(new Float32Array(colors), 3));
  return geometry;
}

/** Massa escura no meio das folhas, para não se ver através da copa. */
function addCore(model: Model, blobs: Blob[], color: string) {
  for (const { center, radius } of blobs) {
    model.add('matte', color, new IcosahedronGeometry(radius * 0.8, 2), { at: [center.x, center.y, center.z] });
  }
}

const blob = (x: number, y: number, z: number, radius: number): Blob => ({ center: new Vector3(x, y, z), radius });

/** Copa de bolas lisas, como num desenho. */
function puffs(model: Model, blobs: Blob[], colors: string[]): Model {
  blobs.forEach(({ center, radius }, i) =>
    model.ball('leaf', colors[i % colors.length], radius * 1.08, [center.x, center.y, center.z]));
  return model;
}

/** Bolinhas espalhadas na superfície: frutas ou flores. */
function sprinkle(model: Model, { center, radius }: Blob, count: number, size: number, colors: string[]): Model {
  for (let i = 0; i < count; i++) {
    const angle = i * 2.399963;
    const height = 0.75 - (i / count) * 0.95;
    const ring = Math.sqrt(1 - height * height) * radius * 1.08;
    model.ball('leaf', colors[i % colors.length], size, [
      center.x + Math.cos(angle) * ring, center.y + height * radius * 1.08, center.z + Math.sin(angle) * ring,
    ]);
  }
  return model;
}

export function treeModel(): Model {
  const blobs = [blob(0, 2.5, 0, 0.72), blob(0.52, 2.1, 0.2, 0.5), blob(-0.5, 2.15, 0.16, 0.52), blob(0.05, 2.0, -0.5, 0.5), blob(0.1, 1.95, 0.52, 0.46), blob(-0.15, 3.05, -0.08, 0.44)];
  if (isPlayful()) {
    const model = new Model({ exact: true }).tube('matte', '#b8794a', 0.2, 0.13, 1.9, [0, 0, 0], 14);
    puffs(model, blobs, ['#6cc551', '#7dd15f', '#5fba4a', '#74cb58']);
    return sprinkle(model, blobs[0], 9, 0.085, ['#ff6b6b']);
  }
  const model = new Model()
    .tube('matte', '#3d2c20', 0.17, 0.1, 1.9, [0, 0, 0], 10)
    .tube('matte', '#3d2c20', 0.27, 0.13, 0.22, [0, 0, 0], 8)
    .tube('matte', '#35261b', 0.07, 0.03, 0.8, [0.26, 1.35, 0.08], 7, { turn: [0, 0, -0.7] })
    .tube('matte', '#35261b', 0.07, 0.03, 0.8, [-0.26, 1.35, 0.06], 7, { turn: [0, 0, 0.7] });
  addCore(model, blobs, '#12200e');
  return model.addRaw('leaf', foliage(blobs, 2400, 0.135, '#1d3814', '#6b8c35', 301));
}

export function bushModel(): Model {
  const blobs = [blob(0, 0.36, 0, 0.36), blob(0.24, 0.28, 0.12, 0.26), blob(-0.25, 0.28, 0.08, 0.27), blob(0.02, 0.28, -0.22, 0.27)];
  if (isPlayful()) {
    const model = puffs(new Model({ exact: true }), blobs, ['#6cc551', '#7dd15f', '#5fba4a']);
    return sprinkle(model, blobs[0], 10, 0.055, ['#ff8fc7', '#ffffff', '#ffd94d']);
  }
  const model = new Model();
  addCore(model, blobs, '#12200e');
  model.addRaw('leaf', foliage(blobs, 800, 0.085, '#1f3d17', '#5f8a3a', 302));
  const random = sequence(303);
  for (let i = 0; i < 9; i++) {
    const angle = random() * Math.PI * 2;
    model.ball('matte', '#c9849c', 0.028, [Math.cos(angle) * 0.36, 0.38 + random() * 0.24, Math.sin(angle) * 0.34]);
  }
  return model;
}

export function pottedPlantModel(): Model {
  const blobs = [blob(0, 0.95, 0, 0.25), blob(0.14, 0.78, 0.08, 0.2), blob(-0.14, 0.76, 0.02, 0.2)];
  if (isPlayful()) {
    const model = new Model({ exact: true })
      .tube('matte', '#ff9f5a', 0.15, 0.21, 0.36, [0, 0, 0])
      .tube('matte', '#ffb87d', 0.225, 0.225, 0.05, [0, 0.34, 0])
      .tube('matte', '#7a4a2b', 0.19, 0.19, 0.02, [0, 0.38, 0]);
    return puffs(model, blobs, ['#6cc551', '#7dd15f', '#5fba4a']);
  }
  const model = new Model()
    .tube('matte', '#8c4a35', 0.15, 0.21, 0.36, [0, 0, 0])
    .tube('matte', '#a55c43', 0.225, 0.225, 0.05, [0, 0.34, 0])
    .tube('matte', '#2a1d14', 0.19, 0.19, 0.02, [0, 0.38, 0])
    .tube('matte', '#4a3a24', 0.02, 0.015, 0.45, [0, 0.38, 0], 7);
  addCore(model, blobs, '#14240f');
  return model.addRaw('leaf', foliage(blobs, 260, 0.17, '#1f4a1c', '#5f9a44', 304));
}

/** Árvores fora do mapa, só de cenário. */
export function outerTrees(map: WorldMap): [x: number, y: number][] {
  const found: [number, number][] = [];
  for (let y = 3 - BORDER; y < map.height + BORDER - 2; y++) {
    for (let x = 3 - BORDER; x < map.width + BORDER - 2; x++) {
      const inside = x >= 0 && y >= 0 && x < map.width && y < map.height;
      if (!inside && groundAt(map, x, y) === 'grass' && hash(x, y, 401) > 0.88) found.push([x, y]);
    }
  }
  return found;
}

function tuftGeometry(): BufferGeometry {
  const random = sequence(501);
  const positions: number[] = [];
  const normals: number[] = [];
  const colors: number[] = [];
  const root = new Color(isPlayful() ? '#6fbf48' : '#1c2b10');
  const tip = new Color(isPlayful() ? '#c5f28c' : '#6d8338');
  for (let i = 0; i < 6; i++) {
    const angle = random() * Math.PI;
    const x = (random() - 0.5) * 0.22;
    const z = (random() - 0.5) * 0.22;
    const height = 0.09 + random() * 0.1;
    const dx = Math.cos(angle) * 0.013;
    const dz = Math.sin(angle) * 0.013;
    positions.push(x - dx, 0, z - dz, x + dx, 0, z + dz, x + (random() - 0.5) * 0.1, height, z + (random() - 0.5) * 0.1);
    for (const color of [root, root, tip]) {
      normals.push(0, 1, 0);
      colors.push(color.r, color.g, color.b);
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(new Float32Array(positions), 3));
  geometry.setAttribute('normal', new BufferAttribute(new Float32Array(normals), 3));
  geometry.setAttribute('color', new BufferAttribute(new Float32Array(colors), 3));
  return geometry;
}

export function createGrass(map: WorldMap): InstancedMesh {
  const tufts: [number, number][] = [];
  const density = isPlayful() ? { inside: 5, outside: 2 } : { inside: 18, outside: 6 };
  for (let y = -BORDER; y < map.height + BORDER; y++) {
    for (let x = -BORDER; x < map.width + BORDER; x++) {
      if (groundAt(map, x, y) !== 'grass') continue;
      const inside = x >= 0 && y >= 0 && x < map.width && y < map.height;
      for (let i = 0; i < (inside ? density.inside : density.outside); i++) tufts.push([x + hash(x, y, 510 + i), y + hash(x, y, 540 + i)]);
    }
  }
  const mesh = new InstancedMesh(tuftGeometry(), grassMaterial(), tufts.length);
  const pose = new Object3D();
  const tint = new Color();
  tufts.forEach(([x, z], i) => {
    pose.position.set(x, 0, z);
    pose.rotation.y = hash(i, 1, 520) * Math.PI * 2;
    pose.scale.setScalar(0.7 + hash(i, 2, 520) * 0.8);
    pose.updateMatrix();
    mesh.setMatrixAt(i, pose.matrix);
    mesh.setColorAt(i, isPlayful() ? tint.set('#ffffff') : tint.setHSL(0.18 + hash(i, 3, 520) * 0.1, 0.3, 0.6 + hash(i, 4, 520) * 0.3));
  });
  mesh.receiveShadow = true;
  return mesh;
}
