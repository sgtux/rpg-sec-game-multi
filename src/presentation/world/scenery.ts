import {
  AdditiveBlending, BufferAttribute, BufferGeometry, CircleGeometry, Group, InstancedMesh, Mesh, MeshBasicMaterial,
  MeshStandardMaterial, NormalBlending, Object3D, Points, ShaderMaterial, Vector3, type Color, type Texture,
} from 'three';
import type { Place, Position, SolidObject, WorldMap } from '@/domain/entities/World';
import { createBuildings } from './buildings';
import { createGround } from './ground';
import { finishMaterials, shared } from './materials';
import { hash, sequence } from './noise';
import { PROP_MODELS } from './props';
import { createSigns } from './signs';
import { isPlayful } from './style';
import { surface } from './surfaces';
import { createGrass, outerTrees } from './vegetation';

/** Paredes e placas são montadas à parte. */
type PropId = Exclude<SolidObject, 'wall' | 'sign'>;

interface Spot {
  x: number;
  z: number;
  turn: number;
  scale: number;
}

function collectSpots(map: WorldMap): Map<PropId, Spot[]> {
  const spots = new Map<PropId, Spot[]>();
  const at = (x: number, y: number) => map.objects[y * map.width + x];
  const put = (object: PropId, spot: Spot) =>
    spots.set(object, [...(spots.get(object) ?? []), spot]);

  map.objects.forEach((object, i) => {
    if (!object || object === 'wall' || object === 'sign') return;
    const x = i % map.width;
    const y = Math.floor(i / map.width);
    if (object === 'fountain') {
      // Ocupa 2×2 blocos e é desenhada uma vez, a partir do canto superior esquerdo.
      if (at(x - 1, y) !== 'fountain' && at(x, y - 1) !== 'fountain') put(object, { x: x + 1, z: y + 1, turn: 0, scale: 1 });
      return;
    }
    const isPlant = object === 'tree' || object === 'bush' || object === 'plant';
    // Fliperamas ficam de costas para a parede ao lado.
    const besideWall = object === 'arcade' ? (at(x - 1, y) === 'wall' ? Math.PI / 2 : at(x + 1, y) === 'wall' ? -Math.PI / 2 : 0) : 0;
    put(object, {
      x: x + 0.5,
      z: y + 0.5,
      turn: isPlant ? hash(x, y, 701) * Math.PI * 2 : besideWall,
      scale: isPlant ? 0.88 + hash(x, y, 702) * 0.26 : 1,
    });
  });
  for (const [x, y] of outerTrees(map)) {
    put('tree', { x: x + 0.5, z: y + 0.5, turn: hash(x, y, 701) * Math.PI * 2, scale: 0.9 + hash(x, y, 702) * 0.5 });
  }
  return spots;
}

function createProps(map: WorldMap): Group {
  const group = new Group();
  const pose = new Object3D();
  for (const [object, spots] of collectSpots(map)) {
    for (const [finish, geometry] of PROP_MODELS[object]().build()) {
      const mesh = new InstancedMesh(geometry, finishMaterials()[finish], spots.length);
      spots.forEach(({ x, z, turn, scale }, i) => {
        pose.position.set(x, 0, z);
        pose.rotation.y = turn;
        pose.scale.setScalar(scale);
        pose.updateMatrix();
        mesh.setMatrixAt(i, pose.matrix);
      });
      mesh.castShadow = finish !== 'glow';
      mesh.receiveShadow = true;
      group.add(mesh);
    }
  }
  return group;
}

function rippledWater() {
  const ripples: Texture = surface('grass').normalMap.clone();
  ripples.repeat.set(0.35, 0.35);
  const material = new MeshStandardMaterial({ color: '#1f5666', roughness: 0.06, metalness: 0.35, normalMap: ripples });
  material.normalScale.set(0.35, 0.35);
  return { material, flow: () => ripples.offset.set(shared.time.value * 0.02, shared.time.value * 0.035) };
}

/** Espelho d'água e jatos da fonte. */
function createWater({ x, y }: Position): Group {
  const group = new Group();
  group.position.set(x, 0, y);
  const { material, flow } = isPlayful()
    ? { material: new MeshBasicMaterial({ color: '#62c8ff' }), flow: null }
    : rippledWater();
  for (const [radius, height] of [[0.81, 0.43], [0.41, 1.165]]) {
    const water = new Mesh(new CircleGeometry(radius, 40).rotateX(-Math.PI / 2), material);
    water.position.y = height;
    water.receiveShadow = true;
    if (flow) water.onBeforeRender = flow;
    group.add(water);
  }

  const drops = 420;
  const seeds = new Float32Array(drops * 3);
  const random = sequence(711);
  for (let i = 0; i < seeds.length; i++) seeds[i] = random();
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(seeds, 3));
  const jets = new Points(geometry, new ShaderMaterial({
    uniforms: {
      uTime: shared.time,
      uColor: { value: isPlayful() ? new Vector3(1, 1, 1) : new Vector3(0.55, 0.78, 0.9) },
      uStrength: { value: isPlayful() ? 0.8 : 0.4 },
    },
    transparent: true,
    depthWrite: false,
    blending: isPlayful() ? NormalBlending : AdditiveBlending,
    vertexShader: /* glsl */ `
      uniform float uTime;
      varying float vFade;
      void main() {
        float life = fract(uTime * (0.7 + position.z * 0.25) + position.y);
        bool upper = position.z > 0.45;
        float angle = position.x * 6.2831853;
        // Em cima, um jato que abre; embaixo, a água que transborda da taça.
        float reach = upper ? 0.32 * life : 0.43 + 0.16 * life;
        float height = upper ? 1.42 + 1.5 * life - 1.85 * life * life : 1.17 - 0.74 * life * life;
        vec4 view = modelViewMatrix * vec4(cos(angle) * reach, height, sin(angle) * reach, 1.0);
        vFade = 1.0 - life * 0.6;
        gl_Position = projectionMatrix * view;
        gl_PointSize = 46.0 / -view.z;
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform float uStrength;
      varying float vFade;
      void main() {
        float alpha = smoothstep(0.5, 0.1, length(gl_PointCoord - 0.5));
        gl_FragColor = vec4(uColor * vFade, alpha * uStrength * vFade);
      }`,
  }));
  jets.frustumCulled = false;
  group.add(jets);
  return group;
}

export function createScenery(map: WorldMap): Group {
  const group = new Group();
  group.add(createGround(map), createGrass(map), createBuildings(map), createProps(map), createSigns(map, roomColor));
  const fountain = map.objects.indexOf('fountain');
  if (fountain >= 0) {
    group.add(createWater({ x: (fountain % map.width) + 1, y: Math.floor(fountain / map.width) + 1 }));
  }
  return group;
}

/** Cor de destaque de cada ambiente, na luz e na placa. */
const roomColor = ({ name }: Place) => ROOM_LIGHTS[name] ?? '#ffd09a';

export interface LightSource {
  position: Vector3;
  color: string | Color;
  intensity: number;
  reach: number;
}

/** Cor da luz de cada ambiente; os que não estão aqui usam um branco quente. */
const ROOM_LIGHTS: Record<string, string> = {
  'Data center': '#5cb8ff', 'Fliperama': '#ff4fb0', 'Café': '#ffab5c', 'Coworking': '#ffe6c4', 'Escritório': '#ffdcae',
  'Banco Cedro': '#ffdf9e', 'Clínica Íris': '#c4ecff',
};

export function lightSources(map: WorldMap): LightSource[] {
  const sources: LightSource[] = [];
  map.objects.forEach((object, i) => {
    if (object !== 'lamp') return;
    const position = new Vector3((i % map.width) + 0.5, 2.5, Math.floor(i / map.width) + 0.5);
    sources.push({ position, color: '#ffb260', intensity: 26, reach: 9 });
  });
  for (const place of map.places) {
    const { x, y, width, height } = place;
    for (const side of [0.3, 0.7]) {
      const position = new Vector3(x + width * side, 3.6, y + height * 0.5);
      sources.push({ position, color: roomColor(place), intensity: 21, reach: 11 });
    }
  }
  return sources;
}
